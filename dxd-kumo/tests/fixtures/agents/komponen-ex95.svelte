<script>
  import { Breadcrumbs, PageHeader } from '@dxd/kumo';

  const tabs = [
    { label: 'General', value: 'general' },
    { label: 'Security', value: 'security' },
  ];
</script>

{#snippet crumbs()}
  <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Projects' }]} />
{/snippet}

<PageHeader breadcrumbs={crumbs} {tabs} defaultTab="general" />
