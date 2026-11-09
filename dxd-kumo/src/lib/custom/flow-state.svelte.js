// =============================================================================
// Flow state + descendants registry — Svelte 5 port of the two context layers
// in upstream `flow/diagram.tsx` (FlowState context) and `flow/use-children.tsx`
// (Descendants context).
//
// The upstream React code reconstructs a tree of nodes from the component
// structure by having every list/parallel group register its immediate
// descendants, and every node report its measured size. This file recreates
// that contract with Svelte 5 context + `$state` (runes-only `.svelte.js`).
//
// Upstream re-claims render order on every React render (template order). Svelte
// components do not re-run their script on parent updates, so order is resolved
// by DOM position instead: every registered element is compared with
// `compareDocumentPosition`, which yields the same order regardless of when a
// node mounted (this is what the upstream async-insertion test relies on).
// =============================================================================
import { getContext, setContext } from 'svelte';
import { computeEdges, computePositions, computeDiagramRect } from './flow-layout.js';

/** Context keys — namespaced like the other Kumo ports. */
export const FLOW_DESCENDANTS_CONTEXT_KEY = 'kumo-flow-descendants';
export const FLOW_STATE_CONTEXT_KEY = 'kumo-flow-state';
export const FLOW_ANCHOR_CONTEXT_KEY = 'kumo-flow-anchor';

let nodeCounter = 0;
/** Stable, unique id generator (stands in for React `useId`). */
export function generateNodeId(prefix = 'kumo-flow-node') {
  nodeCounter += 1;
  return `${prefix}-${nodeCounter}`;
}

// =============================================================================
// Descendants group (per list/parallel)
// =============================================================================

const DOCUMENT_POSITION_PRECEDING = 2;
const DOCUMENT_POSITION_FOLLOWING = 4;

/**
 * A single descendants group — one per `Flow.List` / `Flow.Parallel` (and the
 * implicit root list). Mirrors `useDescendants()` from upstream use-children:
 * children `register(id, renderOrder, props, element)` themselves here, and the
 * group exposes the live, sorted `descendants` array.
 *
 * `register` only re-broadcasts the array when the *structure* changed (new id
 * or missing entry) — pure prop updates are absorbed silently. This guards
 * against the register → re-render → register infinite loop that upstream
 * comments about at length.
 */
export class FlowDescendantsGroup {
  /** Live sorted descendant list; template reads stay reactive. */
  #registeredDescendants = $state([]);

  #map = new Map(); // id -> { id, props, renderOrder, element }
  #orderCounter = 0;
  #orderMap = new Map(); // id -> renderOrder (claimed once, stable)

  /** Public reactive accessor used by nodes/lists/parallels. */
  get descendants() {
    return this.#registeredDescendants;
  }

  /** Claim a stable render order for an id on first call. */
  claimRenderOrder(id) {
    if (!this.#orderMap.has(id)) {
      this.#orderMap.set(id, this.#orderCounter++);
    }
    return this.#orderMap.get(id);
  }

  /**
   * Register (or update) a descendant. Returns an `unregister` function.
   * @param {string} id
   * @param {number} renderOrder
   * @param {Record<string, unknown>} props
   * @param {Element|null} element
   */
  register(id, renderOrder, props, element) {
    const existing = this.#map.get(id);
    const isNew = existing === undefined;
    this.#map.set(id, { id, props, renderOrder, element });
    if (isNew || existing.renderOrder !== renderOrder) this.#commit();
    return () => {
      this.#map.delete(id);
      this.#commit();
    };
  }

  /** Keep the stored DOM element fresh (e.g. when a render snippet element swaps). */
  updateElement(id, element) {
    const existing = this.#map.get(id);
    if (!existing || existing.element === element) return;
    this.#map.set(id, { ...existing, element });
    // Re-commit only if ordering could shift; a basic no-op guard prevents
    // spinning when nothing else changed. Comparing is cheap here.
    this.#commit();
  }

  #commit() {
    const items = [...this.#map.values()];
    items.sort((a, b) => {
      if (a.element && b.element && a.element !== b.element) {
        const position = a.element.compareDocumentPosition(b.element);
        if (position & DOCUMENT_POSITION_FOLLOWING) return -1;
        if (position & DOCUMENT_POSITION_PRECEDING) return 1;
      }
      return a.renderOrder - b.renderOrder;
    });
    this.#registeredDescendants = items;
  }
}

/** Creates a descendants group and sets it as context for children. */
export function createFlowDescendantsContext() {
  const group = new FlowDescendantsGroup();
  setContext(FLOW_DESCENDANTS_CONTEXT_KEY, group);
  return group;
}

/** Reads the nearest descendants group, throwing if none exists. */
export function useFlowDescendantsContext() {
  const group = getContext(FLOW_DESCENDANTS_CONTEXT_KEY);
  if (!group) {
    throw new Error('useDescendantsContext must be used within a DescendantsProvider');
  }
  return group;
}

/** Reads the nearest descendants group, or null when there is none. */
export function useOptionalFlowDescendantsContext() {
  return getContext(FLOW_DESCENDANTS_CONTEXT_KEY) ?? null;
}

/** Alias matching the upstream `useNodeGroup` hook name. */
export const useNodeGroup = useFlowDescendantsContext;

// =============================================================================
// FlowState (diagram root)
// =============================================================================

/**
 * Convert a flat descendant list (of a list/parallel group) into a `TreeNode`.
 * `childrenByParent` maps each group id to its own immediate descendants, so
 * the full tree is reconstructed bottom-up — same as upstream's
 * `descendantsToTree`.
 */
function descendantsToTree(descendants, childrenByParent) {
  return {
    kind: 'list',
    children: (descendants ?? []).map((d) => descendantToTreeNode(d, childrenByParent)),
  };
}

function descendantToTreeNode(d, childrenByParent) {
  if (d.props.kind === 'node') return { kind: 'node', id: d.id };
  const ownDescendants = childrenByParent.get(d.id) ?? [];
  const children = ownDescendants.map((child) =>
    descendantToTreeNode(child, childrenByParent),
  );
  if (d.props.kind === 'parallel') {
    return { kind: 'parallel', children, align: d.props.align };
  }
  return { kind: 'list', children };
}

function structuralKeyOf(descendants) {
  return (descendants ?? [])
    .map((d) => {
      if (d.props.kind === 'node') return JSON.stringify({ id: d.id, kind: 'node' });
      return JSON.stringify({
        id: d.id,
        kind: d.props.kind,
        children: d.props.children,
        align: d.props.align,
      });
    })
    .join('|');
}

/**
 * The diagram-wide store, created once in `Flow.svelte` and shared via the
 * `kumo-flow-state` context. Holds measured node sizes plus the reported
 * descendant structure, and derives edges / positions / rect synchronously.
 *
 * Getters read tracked `$state`, so any `$derived` / `$effect` / template read
 * of `edges`, `nodePositions` or `diagramRect` re-computes automatically.
 */
export class FlowStateStore {
  /** @type {Record<string, {width,height,disabled?,startAnchorOffset?,endAnchorOffset?}>} */
  nodes = $state({});
  rootDescendants = $state(null);
  /** Maps each group id to its own immediate descendants. */
  childrenByParent = $state(new Map());

  orientation = $state('horizontal');
  align = $state('start');

  #rootKey = null;
  #childKeys = new Map();

  constructor({ orientation = 'horizontal', align = 'start' } = {}) {
    this.orientation = orientation;
    this.align = align;
  }

  /**
   * Report a measured node size. Only updates when something actually changed,
   * mirroring upstream's `reportNode` no-op guard.
   */
  reportNode = (id, props) => {
    const existing = this.nodes[id];
    if (
      existing?.width === props.width &&
      existing?.height === props.height &&
      existing?.disabled === props.disabled &&
      existing?.startAnchorOffset === props.startAnchorOffset &&
      existing?.endAnchorOffset === props.endAnchorOffset
    ) {
      return;
    }
    this.nodes = { ...this.nodes, [id]: props };
  };

  removeNode = (id) => {
    if (!(id in this.nodes)) return;
    const next = { ...this.nodes };
    delete next[id];
    this.nodes = next;
  };

  /**
   * Report the immediate descendants of a group (`null` id = root list).
   * Guards on a structural key so pure size updates never re-fire.
   */
  reportDescendants = (id, descendants) => {
    const structuralKey = structuralKeyOf(descendants);
    if (id === null) {
      if (structuralKey === this.#rootKey) return;
      this.#rootKey = structuralKey;
      this.rootDescendants = descendants ?? [];
    } else {
      if (this.#childKeys.get(id) === structuralKey) return;
      this.#childKeys.set(id, structuralKey);
      this.childrenByParent = new Map(this.childrenByParent).set(id, descendants ?? []);
    }
  };

  /** The full tree, derived from root + per-group descendants. */
  get tree() {
    return descendantsToTree(this.rootDescendants, this.childrenByParent);
  }

  get flowState() {
    return {
      nodes: this.nodes,
      tree: this.tree,
      align: this.align,
      orientation: this.orientation,
    };
  }

  /** Derived edges — computed synchronously from the current flow state. */
  get edges() {
    return computeEdges(this.flowState);
  }

  /** Derived node positions — computed synchronously from the current flow state. */
  get nodePositions() {
    return computePositions(this.flowState);
  }

  /** Derived diagram rect (width/height of the laid-out content). */
  get diagramRect() {
    return computeDiagramRect(this.nodePositions, this.flowState);
  }
}

/** Creates the diagram store and sets it on the current tree. */
export function createFlowStateContext(options) {
  const store = new FlowStateStore(options);
  setContext(FLOW_STATE_CONTEXT_KEY, store);
  return store;
}

/** Reads the diagram store, throwing when used outside a Flow. */
export function useFlowStateContext() {
  const store = getContext(FLOW_STATE_CONTEXT_KEY);
  if (!store) {
    throw new Error('useFlowStateContext must be used within a FlowDiagram');
  }
  return store;
}

// =============================================================================
// Flow.Anchor context (per node)
// =============================================================================

/** Sets the anchor-registration callback as context for this node's children. */
export function setFlowAnchorContext(registerAnchor) {
  setContext(FLOW_ANCHOR_CONTEXT_KEY, registerAnchor);
}

/** Reads the anchor-registration callback, throwing when outside a Flow.Node. */
export function useFlowAnchorContext() {
  const register = getContext(FLOW_ANCHOR_CONTEXT_KEY);
  if (typeof register !== 'function') {
    throw new Error('Flow.Anchor must be used within Flow.Node');
  }
  return register;
}
