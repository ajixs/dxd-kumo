<script>
  import { Breadcrumbs, PageHeader } from '@dxd/kumo';
</script>

{#snippet crumbs()}
  <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Projects' }]} />
{/snippet}

<PageHeader breadcrumbs={crumbs} />
