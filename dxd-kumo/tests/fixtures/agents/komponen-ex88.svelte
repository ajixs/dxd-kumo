<script>
  import { Breadcrumbs, Button, PageHeader } from '@dxd/kumo';

  const tabs = [{ label: 'Overview', value: 'overview' }];
</script>

{#snippet crumbs()}
  <Breadcrumbs items={[{ label: 'Home', href: '#' }]} />
{/snippet}

<PageHeader breadcrumbs={crumbs} {tabs} defaultTab="overview">
  <Button variant="primary">Deploy</Button>
</PageHeader>
