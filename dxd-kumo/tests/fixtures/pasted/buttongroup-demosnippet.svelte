<script>
  import { Button, ButtonGroup, DropdownMenu, Icon } from '@dxd/kumo';
</script>

<ButtonGroup aria-label="Deploy">
  <Button variant="primary">Deploy</Button>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render(props)}
        <Button {...props} variant="primary" shape="square" aria-label="More deploy options">
          <Icon name="caret-down" size={18} />
        </Button>
      {/snippet}
    </DropdownMenu.Trigger>
    <!-- alignOffset shifts the menu back across the caret so its leading edge
         lines up with the start of the split button. The primary "Deploy"
         button is ~69px wide at the base size. -->
    <DropdownMenu.Content align="start" alignOffset={-69}>
      <DropdownMenu.Item>Deploy to staging</DropdownMenu.Item>
      <DropdownMenu.Item>Deploy and tail logs</DropdownMenu.Item>
      <DropdownMenu.Item>Schedule deploy…</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</ButtonGroup>
