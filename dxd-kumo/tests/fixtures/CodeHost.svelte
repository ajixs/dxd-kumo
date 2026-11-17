<script>
  // Host for the Code audit: plain Code and Code.Block.
  import Code from '../../src/lib/custom/code-compound.js';

  let { mode = 'plain' } = $props();
</script>

{#if mode === 'plain'}
  <Code code="const x = 1;" lang="ts" />
{:else if mode === 'block'}
  <Code.Block code="const greeting = 'Hello!';" lang="tsx" />
{/if}
