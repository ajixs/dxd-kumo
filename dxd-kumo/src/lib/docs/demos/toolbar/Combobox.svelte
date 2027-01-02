<script>
  import { Combobox, Icon, Toolbar, TOOLBAR_CONTROL_STYLES, cn } from '@dxd/kumo';

  const items = ['All records', 'Active', 'Paused', 'Failed'];
</script>

<Toolbar class="w-full max-w-md">
  <Toolbar.Button>
    {#snippet icon()}<Icon name="funnel-simple" />{/snippet}
    Status
  </Toolbar.Button>
  <Combobox items={items}>
    <Combobox.TriggerInput
      aria-label="Filter status"
      class={cn(TOOLBAR_CONTROL_STYLES, 'flex-1')}
      placeholder="Filter status…"
    />
    <Combobox.Content>
      <Combobox.List>
        {#each items as item (item)}
          <Combobox.Item value={item}>{item}</Combobox.Item>
        {/each}
      </Combobox.List>
      <Combobox.Empty>No matching statuses.</Combobox.Empty>
    </Combobox.Content>
  </Combobox>
</Toolbar>
