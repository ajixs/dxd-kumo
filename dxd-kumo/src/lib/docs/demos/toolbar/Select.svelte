<script>
  import { Icon, Select, Toolbar, TOOLBAR_CONTROL_STYLES } from '@dxd/kumo';
</script>

<Toolbar>
  <Toolbar.Button>
    {#snippet icon()}<Icon name="funnel-simple" />{/snippet}
    Filter
  </Toolbar.Button>
  <Select
    aria-label="Sort records"
    defaultValue="name"
    items={{ name: 'Name', created: 'Created date', status: 'Status' }}
    class={TOOLBAR_CONTROL_STYLES}
  />
  <Toolbar.Button aria-label="View settings">
    {#snippet icon()}<Icon name="gear-six" />{/snippet}
  </Toolbar.Button>
</Toolbar>
