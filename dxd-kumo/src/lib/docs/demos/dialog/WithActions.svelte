<script>
  import { Button, Dialog, Icon } from '@dxd/kumo';
</script>

{#snippet closeIcon()}
  <Icon name="x" size={16} />
{/snippet}

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet render({ props })}<Button {...props}>Save changes</Button>{/snippet}
  </Dialog.Trigger>
  <Dialog class="p-8">
    <div class="mb-4 flex items-start justify-between gap-4 border-b border-kumo-hairline pb-4">
      <Dialog.Title class="text-2xl font-semibold">Save changes</Dialog.Title>
      <Dialog.Close aria-label="Close">
        {#snippet render({ props })}
          <Button {...props} variant="ghost" shape="square" icon={closeIcon} aria-label="Close" />
        {/snippet}
      </Dialog.Close>
    </div>
    <Dialog.Description class="text-kumo-subtle">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
      eiusmod tempor incididunt ut labore et dolore magna aliqua.
    </Dialog.Description>
    <div class="mt-8 flex justify-end gap-2">
      <Dialog.Close>
        {#snippet render({ props })}<Button variant="secondary" {...props}>Cancel</Button>{/snippet}
      </Dialog.Close>
      <Dialog.Close>
        {#snippet render({ props })}<Button variant="primary" {...props}>Save</Button>{/snippet}
      </Dialog.Close>
    </div>
  </Dialog>
</Dialog.Root>
