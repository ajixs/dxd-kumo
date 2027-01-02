<script>
  import { Breadcrumbs, Icon } from '@dxd/kumo';
</script>

<Breadcrumbs>
  <Breadcrumbs.Link href="#">
    {#snippet icon()}<Icon name="house" />{/snippet}
    Home
  </Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Link href="#">Docs</Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Current loading />
</Breadcrumbs>
