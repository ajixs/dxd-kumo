<script>
  import { Breadcrumbs, Button, Icon, PageHeader } from '@dxd/kumo';
</script>

{#snippet houseIcon()}
  <Icon name="house" size={16} />
{/snippet}

{#snippet gearIcon()}
  <Icon name="gear" size={16} />
{/snippet}

{#snippet breadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#" icon={houseIcon}>Home</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current icon={gearIcon}>Settings</Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}

<PageHeader {breadcrumbs} />
