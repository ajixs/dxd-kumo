<script>
  // Host for the ResourceList audit: the SHIPPED block, not the docs replica.
  import { ResourceList, Surface } from '../../src/lib/custom/index.js';

  let { mode = 'basic' } = $props();
</script>

{#snippet dbIcon()}
  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" /></svg>
{/snippet}

{#snippet quickStart()}
  <Surface class="p-4">
    <h3 class="mb-2 font-semibold">Quick Start</h3>
    <p>Create your first namespace.</p>
  </Surface>
{/snippet}

{#snippet extra()}
  <Surface class="p-4">
    <h3 class="mb-2 font-semibold">Learn More</h3>
    <p>Read the docs.</p>
  </Surface>
{/snippet}

{#snippet body()}
  <Surface class="p-4"><p>Main content area</p></Surface>
{/snippet}

{#if mode === 'basic'}
  <ResourceList
    title="KV Namespaces"
    description="Store key-value data globally"
    icon={dbIcon}
  >
    {@render body()}
  </ResourceList>
{:else if mode === 'usage'}
  <ResourceList title="API Keys" description="Manage keys" usage={quickStart}>
    {@render body()}
  </ResourceList>
{:else if mode === 'additional'}
  <ResourceList
    title="Databases"
    description="Manage instances"
    usage={quickStart}
    additionalContent={extra}
  >
    {@render body()}
  </ResourceList>
{/if}
