<script>
  import { Button, ButtonGroup, DropdownMenu, Icon } from '@dxd/kumo';
</script>

<div class="flex flex-wrap items-center gap-4">
  <ButtonGroup aria-label="Deploy">
    <Button size="sm" variant="primary">Deploy</Button>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet render(props)}
          <Button {...props} size="sm" variant="primary" shape="square" aria-label="More deploy options">
            <Icon name="caret-down" size={14} />
          </Button>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start" alignOffset={-55}>
        <DropdownMenu.Item>Deploy to staging</DropdownMenu.Item>
        <DropdownMenu.Item>Schedule deploy…</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </ButtonGroup>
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
      <DropdownMenu.Content align="start" alignOffset={-70}>
        <DropdownMenu.Item>Deploy to staging</DropdownMenu.Item>
        <DropdownMenu.Item>Schedule deploy…</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </ButtonGroup>
  <ButtonGroup aria-label="Deploy">
    <Button size="lg" variant="primary">Deploy</Button>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet render(props)}
          <Button {...props} size="lg" variant="primary" shape="square" aria-label="More deploy options">
            <Icon name="caret-down" size={18} />
          </Button>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start" alignOffset={-78}>
        <DropdownMenu.Item>Deploy to staging</DropdownMenu.Item>
        <DropdownMenu.Item>Schedule deploy…</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </ButtonGroup>
</div>
