<script>
  // Host for the Icon audit: sizes, semantic variants, unknown name, pass-through.
  import { Icon } from '../../src/lib/custom/index.js';

  let { mode = 'default' } = $props();
</script>

{#if mode === 'default'}
  <Icon name="bell" size={20} />
{:else if mode === 'sizes'}
  <Icon name="star" size={16} />
  <Icon name="star" size={24} />
  <Icon name="star" size={32} />
{:else if mode === 'variants'}
  <Icon name="check" variant="success" size={24} />
  <Icon name="info" variant="primary" size={24} />
  <Icon name="warning" variant="danger" size={24} />
{:else if mode === 'plain'}
  <Icon name="star" size={24} />
{:else if mode === 'unknown'}
  <Icon name="not-a-real-icon" />
{:else if mode === 'passthrough'}
  <Icon name="star" data-testid="custom" class="text-kumo-brand" />
{/if}
