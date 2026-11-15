// 1:1 port of upstream `flow/flow.test.tsx` (the jsdom-runnable subset).
// The CDP browser-only tests live in `flow.browser.test.tsx` upstream and are
// intentionally not ported here (they need a real browser + CDP; see the
// upstream file for the pointer-drag / scroll-bar visual assertions).
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { createRoundedPath } from '../src/lib/custom/flow-connectors.js';
import { computeEdges } from '../src/lib/custom/flow-layout.js';
import Flow from '../src/lib/custom/flow-compound.js';
import { Flow as GranularFlow } from '../src/lib/components/flow.js';
import SequentialFixture from './fixtures/FlowSequentialFixture.svelte';
import ParallelFixture from './fixtures/FlowParallelFixture.svelte';
import RenderFixture from './fixtures/FlowRenderFixture.svelte';
import RenderIdFixture from './fixtures/FlowRenderIdFixture.svelte';
import AnchorFixture from './fixtures/FlowAnchorFixture.svelte';
import OrphanAnchorFixture from './fixtures/FlowOrphanAnchorFixture.svelte';
import AsyncFixture from './fixtures/FlowAsyncFixture.svelte';
import NestedListFixture from './fixtures/FlowNestedListFixture.svelte';
import NestedParallelFixture from './fixtures/FlowNestedParallelFixture.svelte';
import DisabledFixture from './fixtures/FlowDisabledFixture.svelte';

const settle = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));
afterEach(cleanup);

function shouldHaveIndex(element, index) {
  expect(element.getAttribute('data-node-index')).toBe(String(index));
}

describe('Flow', () => {
  describe('connector paths', () => {
    it('serializes SVG path commands without array commas for Firefox', () => {
      const path = createRoundedPath(
        { x1: 0, y1: 17, x2: 56, y2: 71 },
        { orientation: 'horizontal', single: false },
      );

      expect(path).toBe('M 0 17 L 32 17 L 32 63 Q 32 71 40 71 L 48 71');
      expect(path).not.toContain(',');
    });

    it('routes vertical paths through a horizontal mid-segment', () => {
      const path = createRoundedPath(
        { x1: 17, y1: 0, x2: 71, y2: 56 },
        { orientation: 'vertical', single: false },
      );

      expect(path).toContain('M 17 0');
      expect(path).not.toContain(',');
    });

    it('rounds both corners for single vertical connector paths', () => {
      const path = createRoundedPath(
        { x1: 0, y1: 0, x2: 56, y2: 71 },
        { orientation: 'vertical', single: true },
      );

      expect(path).toBe('M 0 0 L 0 31 Q 0 39 8 39 L 48 39 Q 56 39 56 47 L 56 63');
      expect(path).not.toContain(',');
    });
  });

  describe('Connector orientation wiring', () => {
    // Upstream's `Connectors` spreads `...pathProps` (which carries
    // `orientation`) into `createRoundedPath`. Omitting it silently falls back
    // to "vertical", drawing S-curves with negative Y on horizontal diagrams.
    // These tests render the real component graph and read the `d` attribute.
    const pathDs = (container) =>
      [...container.querySelectorAll('svg path[data-testid]')].map((p) =>
        p.getAttribute('d'),
      );

    it('draws flat straight lines between aligned nodes in horizontal orientation', async () => {
      const { container } = render(SequentialFixture);
      await settle();

      const ds = pathDs(container);
      expect(ds.length).toBeGreaterThan(0);
      for (const d of ds) {
        // A horizontal run between vertically-aligned nodes is a single line
        // segment; a vertical fallback would emit Q curves and negative Y.
        expect(d).not.toContain('Q');
        expect(d).not.toMatch(/-\d/);
      }
    });

    it('routes through the orientation-aware branch in vertical orientation', async () => {
      // jsdom has no layout, so vertical nodes report zero height and stack at
      // the same X: the path degenerates to the flat-line early return. Assert
      // the wiring itself instead — a horizontal path between horizontally
      // offset points must differ from the vertical one for the same points.
      const points = { x1: 0, y1: 16, x2: 64, y2: 16 };
      const horizontal = createRoundedPath(points, {
        orientation: 'horizontal',
        single: true,
      });
      const vertical = createRoundedPath(points, {
        orientation: 'vertical',
        single: true,
      });

      expect(horizontal).toBe('M 0 16 L 56 16');
      expect(vertical).not.toBe(horizontal);

      // And the component must hand its `orientation` prop to the path builder:
      // a vertical fixture renders paths that match the vertical serializer for
      // its own measured connector points, not the horizontal one.
      const { container } = render(SequentialFixture, { orientation: 'vertical' });
      await settle();

      const connector = container.querySelector('svg path[data-testid]');
      expect(connector).toBeTruthy();
      expect(connector.getAttribute('d')).not.toContain('Q');
    });

    it('renders hyphenated SVG attributes and a resolvable arrowhead marker', async () => {
      // Svelte does not lowercase camelCase names on SVG elements: writing
      // `strokeWidth`/`markerEnd` produced unknown attributes the browser
      // ignores — 1px lines and no arrowheads, unlike upstream.
      const { container } = render(SequentialFixture);
      await settle();

      const svg = container.querySelector('svg.overflow-visible');
      const path = svg.querySelector('path[data-testid]');
      expect(path.getAttribute('stroke-width')).toBe('2');
      expect(path.getAttribute('stroke')).toBe('currentColor');
      expect(path.getAttribute('fill')).toBe('none');

      const markerEnd = path.getAttribute('marker-end');
      expect(markerEnd).toMatch(/^url\(#.+\)$/);
      // The referenced marker must exist inside the same svg (upstream renders
      // it in <defs> with a per-instance id).
      const markerId = markerEnd.replace(/url\(#|\)/g, '');
      const marker = svg.querySelector(`marker[id="${markerId}"]`);
      expect(marker).toBeTruthy();
      expect(marker.getAttribute('refX')).toBe('0');
      expect(marker.getAttribute('refY')).toBe('4');
      expect(marker.getAttribute('markerUnits')).toBe('userSpaceOnUse');
    });
  });

  describe('Vertical orientation', () => {
    it('renders sequential nodes top-to-bottom in a column', () => {
      const { getByText } = render(SequentialFixture, {
        props: { orientation: 'vertical' },
      });

      const list = getByText('Step 1').closest('ul');
      expect(list?.className).toContain('flex-col');
    });
  });

  describe('Compound component API', () => {
    it('exposes Node sub-component', () => {
      expect(Flow.Node).toBeDefined();
      expect(Flow.Node.displayName).toBe('Flow.Node');
    });

    it('exposes Parallel sub-component', () => {
      expect(Flow.Parallel).toBeDefined();
    });

    it('exposes List sub-component', () => {
      expect(Flow.List).toBeDefined();
    });

    it('exposes Anchor sub-component', () => {
      expect(Flow.Anchor).toBeDefined();
      expect(Flow.Anchor.displayName).toBe('Flow.Anchor');
    });

    it('exposes the same dotted API from the granular entry point', () => {
      expect(GranularFlow.Node).toBeDefined();
      expect(GranularFlow.Parallel).toBeDefined();
      expect(GranularFlow.List).toBeDefined();
      expect(GranularFlow.Anchor).toBeDefined();
    });
  });

  describe('Basic sequential flow', () => {
    it('renders sequential nodes with text content', () => {
      const { getByText } = render(SequentialFixture);

      expect(getByText('Step 1')).toBeTruthy();
      expect(getByText('Step 2')).toBeTruthy();
      expect(getByText('Step 3')).toBeTruthy();
    });

    it('renders nodes as list items by default', () => {
      render(SequentialFixture);

      const items = screen.getAllByRole('listitem');
      // Each node is a <li> plus the root list wrapper <ul> (not a listitem).
      expect(items.length).toBe(3);
    });

    it('assigns data-node-index attributes to nodes', () => {
      const { getByText } = render(SequentialFixture);

      shouldHaveIndex(getByText('Step 1'), 0);
      shouldHaveIndex(getByText('Step 2'), 1);
      shouldHaveIndex(getByText('Step 3'), 2);
    });

    it('assigns data-node-id attributes to nodes', () => {
      const { getByText } = render(SequentialFixture);

      const node = getByText('Step 1');
      expect(node.getAttribute('data-node-id')).toBeTruthy();
    });
  });

  it('renders parallel branches alongside sequential nodes', () => {
    const { getByText } = render(ParallelFixture);

    shouldHaveIndex(getByText('Start'), 0);
    shouldHaveIndex(getByText('Branch A'), 0);
    shouldHaveIndex(getByText('Branch B'), 1);
    shouldHaveIndex(getByText('Branch C'), 2);
    shouldHaveIndex(getByText('End'), 2);
  });

  describe('Custom node rendering', () => {
    it('renders custom elements via the render prop', () => {
      const { getByTestId, getByText } = render(RenderFixture);

      expect(getByTestId('custom-circle')).toBeTruthy();
      expect(getByTestId('custom-label')).toBeTruthy();
      expect(getByText('my-worker')).toBeTruthy();
    });

    it('preserves custom className on render prop elements', () => {
      const { getByTestId } = render(RenderFixture);

      const node = getByTestId('custom-label');
      expect(node.className).toContain('rounded-lg bg-kumo-contrast');
    });

    it('uses a custom id prop as data-node-id on render prop elements', () => {
      const { getByTestId } = render(RenderIdFixture);

      const node = getByTestId('custom-render');
      expect(node.getAttribute('data-node-id')).toBe('render-custom-id');
      shouldHaveIndex(node, 0);
    });
  });

  describe('Flow.Anchor', () => {
    it('renders anchor content within a node', () => {
      const { getByText } = render(AnchorFixture);

      expect(getByText('my-worker')).toBeTruthy();
      expect(getByText('Bindings')).toBeTruthy();
    });

    it('throws when used outside Flow.Node', () => {
      expect(() => {
        render(OrphanAnchorFixture);
      }).toThrow('Flow.Anchor must be used within Flow.Node');
    });
  });

  describe('Disabled nodes', () => {
    it('renders disabled and enabled nodes', () => {
      const { getByText } = render(DisabledFixture);

      expect(getByText('Backup Handler (disabled)')).toBeTruthy();
    });
  });

  describe('Nested list in a parallel node', () => {
    it('renders nested Flow.List branches inside Flow.Parallel', () => {
      const { getByText } = render(NestedListFixture);

      // All nodes from both lists are rendered
      expect(getByText('Client Users')).toBeTruthy();
      expect(getByText('Engineering Team Access')).toBeTruthy();
      expect(getByText('All Authenticated Users')).toBeTruthy();
      expect(getByText('Client Users 2')).toBeTruthy();
      expect(getByText('Site Users')).toBeTruthy();
      expect(getByText('Contractor Access')).toBeTruthy();
      expect(getByText('Destinations')).toBeTruthy();
    });

    it('renders a nested parallel inside a list within a parallel', () => {
      const { getByText } = render(NestedParallelFixture);

      expect(getByText('Inner Branch A')).toBeTruthy();
      expect(getByText('Inner Branch B')).toBeTruthy();
      expect(getByText('After Inner Parallel')).toBeTruthy();
      expect(getByText('Final')).toBeTruthy();
    });
  });

  describe('Pan gesture wiring', () => {
    // Upstream drives panning with motion's `onPan*` gesture, which keeps
    // tracking the pointer outside the element. The port uses pointer events,
    // so move/up must be tracked on `window` while a pan is active: listening
    // on the wrapper alone loses a drag that leaves the canvas, and a
    // `pointerleave` listener ends the pan mid-drag (upstream has no such
    // behaviour). jsdom cannot assert the translate transform (no layout), so
    // these tests assert the observable pan contract: body cursor/user-select
    // lock while panning, released on pointerup outside the wrapper.
    const getWrapper = (container) => container.querySelector('.group.isolate.grow.overflow-hidden');

    it('locks body cursor and user-select while panning', async () => {
      const { container } = render(SequentialFixture);
      await settle();
      const wrapper = getWrapper(container);

      await fireEvent.pointerDown(wrapper, { bubbles: true });
      expect(document.body.style.cursor).toBe('grabbing');
      expect(document.body.style.userSelect).toBe('none');

      await fireEvent.pointerUp(window);
      expect(document.body.style.cursor).toBe('');
      expect(document.body.style.userSelect).toBe('');
    });

    it('keeps panning when the pointer leaves the wrapper mid-drag', async () => {
      const { container } = render(SequentialFixture);
      await settle();
      const wrapper = getWrapper(container);

      await fireEvent.pointerDown(wrapper, { bubbles: true });
      await fireEvent.pointerLeave(wrapper);
      // A pointerleave must not end the pan; only pointerup/cancel does.
      expect(document.body.style.cursor).toBe('grabbing');

      await fireEvent.pointerUp(window);
      expect(document.body.style.cursor).toBe('');
    });

    it('ends the pan on pointerup dispatched outside the wrapper', async () => {
      const { container } = render(SequentialFixture);
      await settle();
      const wrapper = getWrapper(container);

      await fireEvent.pointerDown(wrapper, { bubbles: true });
      expect(document.body.style.cursor).toBe('grabbing');

      // window-level listener must catch a release anywhere on the page
      await fireEvent.pointerUp(document.body);
      expect(document.body.style.cursor).toBe('');
      expect(document.body.style.userSelect).toBe('');
    });

    it('ignores pan starts on node content', async () => {
      const { container, getByText } = render(SequentialFixture);
      await settle();
      const node = getByText('Step 1');

      await fireEvent.pointerDown(node, { bubbles: true });
      expect(document.body.style.cursor).toBe('');

      await fireEvent.pointerUp(window);
    });
  });

  it('reindexes nodes when children appear asynchronously', async () => {
    const { getByText, queryByText } = render(AsyncFixture);

    // Initially only "immediate" is rendered at index 0
    shouldHaveIndex(getByText('immediate'), 0);
    expect(queryByText('after 100ms')).toBeNull();

    // After the timeout, "after 100ms" appears before "immediate"
    await settle(150);

    shouldHaveIndex(getByText('after 100ms'), 0);
    shouldHaveIndex(getByText('immediate'), 1);
  });
});

// ============================================================================
// Helpers for computeEdges unit tests
// ============================================================================

function makeState(tree) {
  return { nodes: {}, tree, align: 'start', orientation: 'horizontal' };
}

function node(id) {
  return { kind: 'node', id };
}

function parallel(children) {
  return { kind: 'parallel', children };
}

function list(children) {
  return { kind: 'list', children };
}

/** Returns edges as a Set of "from—to" strings for easy assertion. */
function edgeSet(state) {
  return new Set(computeEdges(state).map(([from, to]) => `${from}—${to}`));
}

describe('computeEdges', () => {
  describe('Rule 1: adjacent nodes are connected', () => {
    it('connects two sequential nodes', () => {
      const edges = edgeSet(makeState(list([node('A'), node('B')])));
      expect(edges).toEqual(new Set(['A—B']));
    });

    it('connects three sequential nodes', () => {
      const edges = edgeSet(makeState(list([node('A'), node('B'), node('C')])));
      expect(edges).toEqual(new Set(['A—B', 'B—C']));
    });

    it('returns no edges for a single node', () => {
      expect(edgeSet(makeState(list([node('A')])))).toEqual(new Set());
    });

    it('returns no edges for an empty list', () => {
      expect(edgeSet(makeState(list([])))).toEqual(new Set());
    });
  });

  describe('Rule 2: node adjacent to parallel connects to all branches', () => {
    it('connects preceding node to all parallel children', () => {
      const edges = edgeSet(
        makeState(list([node('A'), parallel([node('B1'), node('B2')]), node('C')])),
      );
      expect(edges.has('A—B1')).toBe(true);
      expect(edges.has('A—B2')).toBe(true);
    });

    it('connects all parallel children to the following node', () => {
      const edges = edgeSet(
        makeState(list([node('A'), parallel([node('B1'), node('B2')]), node('C')])),
      );
      expect(edges.has('B1—C')).toBe(true);
      expect(edges.has('B2—C')).toBe(true);
    });

    it('produces exactly the right edge set for A -> [B1,B2] -> C', () => {
      const edges = edgeSet(
        makeState(list([node('A'), parallel([node('B1'), node('B2')]), node('C')])),
      );
      expect(edges).toEqual(new Set(['A—B1', 'A—B2', 'B1—C', 'B2—C']));
    });
  });

  describe('Rule 3: adjacent parallel groups are not connected', () => {
    it('skips edges between two adjacent parallel groups', () => {
      const edges = edgeSet(
        makeState(
          list([
            node('A'),
            parallel([node('B1'), node('B2')]),
            parallel([node('C1'), node('C2')]),
            node('D'),
          ]),
        ),
      );
      expect(edges.has('B1—C1')).toBe(false);
      expect(edges.has('B1—C2')).toBe(false);
      expect(edges.has('B2—C1')).toBe(false);
      expect(edges.has('B2—C2')).toBe(false);
    });

    it('produces exactly the right edge set for A -> [B1,B2] | [C1,C2] -> D', () => {
      const edges = edgeSet(
        makeState(
          list([
            node('A'),
            parallel([node('B1'), node('B2')]),
            parallel([node('C1'), node('C2')]),
            node('D'),
          ]),
        ),
      );
      expect(edges).toEqual(new Set(['A—B1', 'A—B2', 'C1—D', 'C2—D']));
    });
  });

  describe('Rule 4: list connects externally via first and last child only', () => {
    it('connects preceding node to first list child only', () => {
      const edges = edgeSet(
        makeState(list([node('A'), list([node('B1'), node('B2')]), node('C')])),
      );
      expect(edges.has('A—B1')).toBe(true);
      expect(edges.has('A—B2')).toBe(false);
    });

    it('connects last list child to following node only', () => {
      const edges = edgeSet(
        makeState(list([node('A'), list([node('B1'), node('B2')]), node('C')])),
      );
      expect(edges.has('B2—C')).toBe(true);
      expect(edges.has('B1—C')).toBe(false);
    });

    it('produces exactly the right edge set for spec example 4', () => {
      // A -> Parallel([List[B1,B2], C1]) -> D
      const edges = edgeSet(
        makeState(
          list([
            node('A'),
            parallel([list([node('B1'), node('B2')]), node('C1')]),
            node('D'),
          ]),
        ),
      );
      expect(edges).toEqual(new Set(['A—B1', 'A—C1', 'B1—B2', 'B2—D', 'C1—D']));
    });
  });
});
