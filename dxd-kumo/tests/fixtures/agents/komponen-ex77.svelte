<script>
  import { Select, Toolbar, TOOLBAR_CONTROL_STYLES } from '@dxd/kumo';
</script>

<Toolbar aria-label="Sort">
  <Toolbar.Button icon="funnel-simple">Filter</Toolbar.Button>
  <Select
    aria-label="Sort records"
    defaultValue="name"
    items={{ name: 'Name', created: 'Created date' }}
    class={TOOLBAR_CONTROL_STYLES}
  />
</Toolbar>
