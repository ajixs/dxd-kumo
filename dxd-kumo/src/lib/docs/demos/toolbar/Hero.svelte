<script>
  import { Icon, InputGroupAddon, InputGroupInput, Toolbar } from '@dxd/kumo';
</script>

<Toolbar class="w-full max-w-md">
  <Toolbar.InputGroup aria-label="Search DNS records" class="flex-1">
    <InputGroupAddon>
      <Icon name="magnifying-glass" />
    </InputGroupAddon>
    <InputGroupInput placeholder="Search DNS records" />
  </Toolbar.InputGroup>
  <Toolbar.Button aria-label="Filter">
    {#snippet icon()}<Icon name="funnel-simple" />{/snippet}
  </Toolbar.Button>
  <Toolbar.Button aria-label="Settings">
    {#snippet icon()}<Icon name="gear-six" />{/snippet}
  </Toolbar.Button>
</Toolbar>
