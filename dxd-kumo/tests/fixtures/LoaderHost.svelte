<script>
  // Host for the Loader audit: every size form, custom label and colour.
  import { Loader } from '../../src/lib/custom/index.js';

  let { mode = 'default' } = $props();
</script>

{#if mode === 'default'}
  <Loader />
{:else if mode === 'customSize'}
  <Loader size={24} />
{:else if mode === 'named'}
  <Loader size="sm" />
  <Loader size="base" />
  <Loader size="lg" />
{:else if mode === 'numeric'}
  <Loader size={48} />
{:else if mode === 'label'}
  <Loader aria-label="Memuat data" />
{:else if mode === 'colored'}
  <Loader class="text-kumo-subtle" />
{/if}
