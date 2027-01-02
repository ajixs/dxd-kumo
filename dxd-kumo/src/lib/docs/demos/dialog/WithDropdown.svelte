<script>
  import { Button, Dialog, DropdownMenu, Icon } from '@dxd/kumo';
</script>

{#snippet closeIcon()}
  <Icon name="x" size={16} />
{/snippet}

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet render({ props })}<Button {...props}>Open Form</Button>{/snippet}
  </Dialog.Trigger>
  <Dialog class="p-8">
    <div class="mb-4 flex items-start justify-between gap-4 border-b border-kumo-hairline pb-4">
      <Dialog.Title class="text-2xl font-semibold">Resource Actions</Dialog.Title>
      <Dialog.Close aria-label="Close">
        {#snippet render({ props })}
          <Button {...props} variant="ghost" shape="square" icon={closeIcon} aria-label="Close" />
        {/snippet}
      </Dialog.Close>
    </div>
    <Dialog.Description class="mb-4 text-kumo-subtle">
      Choose an action for the selected resource.
    </Dialog.Description>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet render({ props })}<Button {...props}>Actions</Button>{/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Edit</DropdownMenu.Item>
        <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item variant="danger">Delete</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
    <div class="mt-8 flex justify-end">
      <Dialog.Close>
        {#snippet render({ props })}<Button variant="secondary" {...props}>Close</Button>{/snippet}
      </Dialog.Close>
    </div>
  </Dialog>
</Dialog.Root>
