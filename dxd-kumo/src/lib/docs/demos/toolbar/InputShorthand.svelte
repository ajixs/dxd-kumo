<script>
  import { Icon, Toolbar } from '@dxd/kumo';
</script>

<Toolbar class="w-full max-w-md">
  <Toolbar.Input
    aria-label="Search DNS records"
    placeholder="Search DNS records"
    class="flex-1"
  />
  <Toolbar.Button aria-label="Filter">
    {#snippet icon()}<Icon name="funnel-simple" />{/snippet}
  </Toolbar.Button>
  <Toolbar.Button aria-label="Settings">
    {#snippet icon()}<Icon name="gear-six" />{/snippet}
  </Toolbar.Button>
</Toolbar>
