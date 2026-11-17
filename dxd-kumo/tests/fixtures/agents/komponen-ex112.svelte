<script>
  import { ResourceList, Surface } from '@dxd/kumo';
</script>

{#snippet body()}
  <Surface class="p-6">
    <p>Daftar resource ada di sini.</p>
  </Surface>
{/snippet}

<ResourceList
  title="KV Namespaces"
  description="Store key-value data globally with low-latency access"
>
  {@render body()}
</ResourceList>
