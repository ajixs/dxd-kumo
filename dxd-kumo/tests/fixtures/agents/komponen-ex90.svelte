<script>
  import { Combobox, Toolbar, TOOLBAR_CONTROL_STYLES, cn } from '@dxd/kumo';

  const items = ['All records', 'Active', 'Paused'];
</script>

<Toolbar aria-label="Filter">
  <Combobox items={items}>
    <Combobox.TriggerInput
      aria-label="Filter records"
      class={cn(TOOLBAR_CONTROL_STYLES, 'flex-1')}
    />
    <Combobox.Content>
      <Combobox.List>
        {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
      </Combobox.List>
    </Combobox.Content>
  </Combobox>
</Toolbar>
