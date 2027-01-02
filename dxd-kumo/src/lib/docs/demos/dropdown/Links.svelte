<script>
  import { Button, DropdownMenu } from '@dxd/kumo';
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet render(props)}<Button {...props}>Resources</Button>{/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.LinkItem href="/settings" icon="gear">Settings</DropdownMenu.LinkItem>
    <DropdownMenu.LinkItem href="/docs" icon="book-open">Documentation</DropdownMenu.LinkItem>
    <DropdownMenu.Separator />
    <DropdownMenu.LinkItem href="https://developers.cloudflare.com" target="_blank" rel="noreferrer">Developer Docs</DropdownMenu.LinkItem>
  </DropdownMenu.Content>
</DropdownMenu.Root>
