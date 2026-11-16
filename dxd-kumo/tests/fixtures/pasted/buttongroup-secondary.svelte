<script>
  import { Button, ButtonGroup, DropdownMenu, Icon } from '@dxd/kumo';
</script>

<ButtonGroup aria-label="Save">
  <Button variant="secondary">Save</Button>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render(props)}
        <Button {...props} variant="secondary" shape="square" aria-label="More save options">
          <Icon name="caret-down" size={18} />
        </Button>
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content align="start" alignOffset={-55}>
      <DropdownMenu.Item>Save as draft</DropdownMenu.Item>
      <DropdownMenu.Item>Save and publish</DropdownMenu.Item>
      <DropdownMenu.Item>Save a copy…</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</ButtonGroup>
