<script>
  import { DropdownMenu } from '@dxd/kumo';

  // `side` is forwarded through to bits-ui's SubContent so the rendered popup
  // resolves a real `data-side` from the primitive (top/bottom = block,
  // left/right = inline). `sideOffset`, `alignOffset` and `onPlaced` are the
  // exact values under test.
  let {
    side = undefined,
    sideOffset = undefined,
    alignOffset = undefined,
    onPlaced = undefined,
  } = $props();

  let open = $state(false);
</script>

<DropdownMenu.Root bind:open>
  <DropdownMenu.Trigger>{#snippet render(p)}<button {...p}>Actions</button>{/snippet}</DropdownMenu.Trigger>
  <DropdownMenu.Content forceMount data-testid="menu-content">
    <DropdownMenu.Sub open>
      <DropdownMenu.SubTrigger icon="globe">Language</DropdownMenu.SubTrigger>
      <DropdownMenu.SubContent
        forceMount
        data-testid="submenu-content"
        {side}
        {sideOffset}
        {alignOffset}
        {onPlaced}
      >
        <DropdownMenu.Item onSelect={() => open = false}>Nested action</DropdownMenu.Item>
      </DropdownMenu.SubContent>
    </DropdownMenu.Sub>
  </DropdownMenu.Content>
</DropdownMenu.Root>
