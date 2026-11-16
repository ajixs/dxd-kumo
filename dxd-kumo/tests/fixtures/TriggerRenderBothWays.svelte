<script>
  // Both documented `render` signatures must produce a working trigger.
  import { Button, DropdownMenu } from '../../src/lib/custom/index.js';
</script>

<div data-testid="flat">
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render(props)}<Button {...props}>Flat</Button>{/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item>Flat item</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</div>

<div data-testid="wrapped">
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render({ props })}<Button {...props}>Wrapped</Button>{/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item>Wrapped item</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</div>
