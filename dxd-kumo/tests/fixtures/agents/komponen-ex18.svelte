<script>
  import { DropdownMenu } from '@dxd/kumo';
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
  <DropdownMenu.Portal>
    <DropdownMenu.Positioner sideOffset={8}>
      {#snippet child({ props })}
        <DropdownMenu.Popup {...props} class="min-w-56">
          <DropdownMenu.Item>Edit</DropdownMenu.Item>
        </DropdownMenu.Popup>
      {/snippet}
    </DropdownMenu.Positioner>
  </DropdownMenu.Portal>
</DropdownMenu.Root>
