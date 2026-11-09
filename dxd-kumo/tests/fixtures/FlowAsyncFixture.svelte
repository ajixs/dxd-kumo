<script>
  // A node appears asynchronously (100ms) before the always-present node.
  // The descendants registry must reindex so the delayed node gets index 0
  // (its template position), matching upstream React render-order semantics.
  import { onMount } from 'svelte';
  import { Flow } from '../../src/lib/custom/flow-compound.js';

  let showDelayed = $state(false);

  onMount(() => {
    const timer = setTimeout(() => (showDelayed = true), 100);
    return () => clearTimeout(timer);
  });
</script>

<Flow>
  {#if showDelayed}
    <Flow.Node>after 100ms</Flow.Node>
  {/if}
  <Flow.Node>immediate</Flow.Node>
</Flow>
