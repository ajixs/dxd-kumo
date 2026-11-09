<script>
  // Flow.Parallel — 1:1 port of upstream `flow/parallel.tsx` FlowParallelNode.
  // A parallel group: children are laid out on separate branches. Owns a
  // descendants group for its children, registers itself in the enclosing
  // group, and reports its descendants upward so Flow can rebuild the tree.
  import { onMount, untrack } from 'svelte';
  import {
    generateNodeId,
    createFlowDescendantsContext,
    useFlowDescendantsContext,
    useFlowStateContext,
  } from './flow-state.svelte.js';

  let { children, align = undefined } = $props();

  // Read the enclosing descendants context BEFORE creating our own group, so
  // the parallel registers into its parent (list) group, not into itself.
  const parentGroup = useFlowDescendantsContext();
  const group = createFlowDescendantsContext();
  const store = useFlowStateContext();

  const nodeId = generateNodeId();
  const renderOrder = parentGroup.claimRenderOrder(nodeId);

  let element = $state(null);

  // Register in the parent group on mount; unregister on destroy.
  onMount(() => {
    const unregister = parentGroup.register(
      nodeId,
      renderOrder,
      { kind: 'parallel', children: [], align },
      element,
    );
    return () => unregister();
  });

  // Structural children ids — used as the registration props so the parent's
  // structural key changes whenever this branch set changes.
  const childIds = $derived(group.descendants.map((d) => d.id));

  // Keep the stored entry fresh without remove→re-add (no structural bump):
  // re-register with the latest children ids / align whenever they change.
  $effect(() => {
    parentGroup.register(
      nodeId,
      renderOrder,
      { kind: 'parallel', children: childIds, align },
      element,
    );
  });

  // Report our immediate descendants upward so Flow can reconstruct the full
  // tree for this parallel branch. Depends on the descendants array identity,
  // which only changes when the structure changed.
  $effect(() => {
    store.reportDescendants(nodeId, group.descendants);
  });

  const index = $derived(parentGroup.descendants.findIndex((d) => d.id === nodeId));
</script>

<li bind:this={element} data-node-index={index}>
  {#if children}
    {@render children()}
  {/if}
</li>
