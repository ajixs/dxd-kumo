<script>
  import { Icon, Toolbar } from '@dxd/kumo';
</script>

<Toolbar class="w-full max-w-lg">
  <Toolbar.Input
    aria-label="Search records"
    class="flex-1"
    placeholder="Search"
  />
  <Toolbar.Button aria-label="Search">
    {#snippet icon()}<Icon name="magnifying-glass" />{/snippet}
  </Toolbar.Button>
</Toolbar>
