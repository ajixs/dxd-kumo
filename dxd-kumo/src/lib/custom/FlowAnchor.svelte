<script>
  // Flow.Anchor — 1:1 port of upstream `flow/node.tsx` FlowAnchor.
  // Marks a custom attachment point for connectors within a Flow.Node. Registers
  // the element with the parent node so its midpoint offset is measured and
  // included in the node's start/end anchor offsets.
  import { onMount } from 'svelte';
  import { useFlowAnchorContext } from './flow-state.svelte.js';

  let {
    type = undefined, // "start" | "end" | undefined (undefined => both)
    render = undefined,
    children,
  } = $props();

  const registerAnchor = useFlowAnchorContext();
  // The anchor type cannot change after mount; capturing the initial value is
  // intentional (registration happens once in onMount).
  // svelte-ignore state_referenced_locally
  const anchorType = type ?? 'both';

  let element = $state(null);

  onMount(() => {
    const el = element;
    if (!el) return;
    const cleanup = registerAnchor(anchorType, el);
    return () => {
      cleanup?.();
      registerAnchor(anchorType, null);
    };
  });

  const ref = (el) => {
    element = el;
  };
</script>

{#if render}
  {@render render({ props: {}, children, ref })}
{:else}
  <div use:ref>
    {#if children}
      {@render children()}
    {/if}
  </div>
{/if}
