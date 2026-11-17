<script>
  import { ResourceList, Surface } from '@dxd/kumo';
</script>

{#snippet usage()}
  <Surface class="p-4">
    <h3 class="mb-2 font-semibold">Quick Start</h3>
    <p>Buat namespace pertamamu.</p>
  </Surface>
{/snippet}

{#snippet extra()}
  <Surface class="p-4">
    <h3 class="mb-2 font-semibold">Learn More</h3>
    <p>Baca dokumentasinya.</p>
  </Surface>
{/snippet}

<ResourceList title="API Keys" description="Manage keys" {usage} additionalContent={extra}>
  <p>Konten utama</p>
</ResourceList>
