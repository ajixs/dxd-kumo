<script>
  import { Breadcrumbs, Button, Icon, PageHeader } from '@dxd/kumo';
</script>

{#snippet houseIcon()}
  <Icon name="house" size={16} />
{/snippet}

{#snippet codeIcon()}
  <Icon name="code" size={16} />
{/snippet}

{#snippet globeIcon()}
  <Icon name="globe" size={16} />
{/snippet}

{#snippet breadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#" icon={houseIcon}>Workers &amp; Pages</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>cloudflare-dev-platform</Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}

<PageHeader
  class="w-full"
  {breadcrumbs}
  tabs={[
    { label: 'Overview', value: 'overview' },
    { label: 'Metrics', value: 'metrics' },
    { label: 'Deployments', value: 'deployments' },
    { label: 'Bindings', value: 'bindings' },
    { label: 'Observability', value: 'observability' },
    { label: 'Settings', value: 'settings' },
  ]}
  defaultTab="overview"
  onValueChange={(value) => console.log(value)}
>
  <Button icon={codeIcon} class="h-8">Edit code</Button>
  <Button icon={globeIcon} variant="primary" class="h-8">Visit</Button>
</PageHeader>
