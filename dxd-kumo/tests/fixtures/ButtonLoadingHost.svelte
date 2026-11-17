<script>
  import { Button } from '../../src/lib/custom/index.js';
  let { withLabel = false } = $props();
</script>

{#if withLabel}
  <Button loading aria-label="Saving">Save</Button>
{:else}
  <Button loading>Save</Button>
{/if}
