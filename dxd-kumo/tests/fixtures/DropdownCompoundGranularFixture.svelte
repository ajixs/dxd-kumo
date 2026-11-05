<script>
  import { DropdownMenu } from '@dxd/kumo/components/dropdown';
</script>

<DropdownMenu.Root open>
  <DropdownMenu.Trigger>Granular trigger</DropdownMenu.Trigger>
  <DropdownMenu.Content forceMount>
    <DropdownMenu.Item>Granular item <DropdownMenu.Shortcut>⌘K</DropdownMenu.Shortcut></DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
