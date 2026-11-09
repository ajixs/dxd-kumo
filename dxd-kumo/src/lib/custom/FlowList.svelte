<script>
  // Flow.List — 1:1 port of upstream `flow/diagram.tsx` FlowNodeList.
  // A group of nodes laid out in sequence. The root Flow renders one implicit
  // Flow.List wrapping the children; nesting `Flow.List` inside `Flow.Parallel`
  // produces sequential branches. This is the "DescendantsProvider" that node
  // registration and nesting depend on.
  import { onMount } from 'svelte';
  import {
    generateNodeId,
    createFlowDescendantsContext,
    useOptionalFlowDescendantsContext,
    useFlowStateContext,
  } from './flow-state.svelte.js';

  let { children } = $props();

  const store = useFlowStateContext();

  // Read the enclosing descendants context BEFORE creating our own, so a
  // nested list registers into its parent (parallel) group.
  const parentGroup = useOptionalFlowDescendantsContext();

  // Our own descendants group, provided to children.
  const group = createFlowDescendantsContext();

  const isRoot = parentGroup === null;
  const listId = isRoot ? null : generateNodeId();

  let element = $state(null);

  // Register in the parent group on mount; unregister on destroy.
  onMount(() => {
    if (isRoot) return;
    const renderOrder = parentGroup.claimRenderOrder(listId);
    const unregister = parentGroup.register(
      listId,
      renderOrder,
      { kind: 'list', children: [] },
      element,
    );
    return () => unregister();
  });

  // Structural children ids — registration props so the parent's structural
  // key changes whenever this branch set changes.
  const childIds = $derived(group.descendants.map((d) => d.id));

  // Keep the stored entry fresh without remove→re-add (no structural bump):
  // re-register with the latest children ids whenever they change.
  $effect(() => {
    if (isRoot) return;
    const renderOrder = parentGroup.claimRenderOrder(listId);
    parentGroup.register(
      listId,
      renderOrder,
      { kind: 'list', children: childIds },
      element,
    );
  });

  // Report our immediate descendants upward so Flow can reconstruct the full
  // tree. Root list uses null as id; nested lists use their own id.
  $effect(() => {
    store.reportDescendants(listId, group.descendants);
  });

  const index = $derived(
    isRoot ? undefined : parentGroup.descendants.findIndex((d) => d.id === listId),
  );

  const orientClass = $derived(
    store.orientation === 'vertical'
      ? 'ml-0 list-none flex flex-col'
      : 'ml-0 list-none',
  );
</script>

<ul bind:this={element} class={orientClass}>
  {#if children}
    {@render children()}
  {/if}
</ul>
