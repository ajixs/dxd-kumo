<script>
  import { Button, Dialog, Icon } from '@dxd/kumo';
</script>

<Dialog.Root disablePointerDismissal>
  <Dialog.Trigger>
    {#snippet render({ props })}
      <Button {...props} variant="destructive">Delete Project</Button>
    {/snippet}
  </Dialog.Trigger>
  <Dialog class="p-8">
    <div class="mb-4 flex items-center gap-3 border-b border-kumo-hairline pb-4">
      <div class="flex h-10 w-10 items-center justify-center rounded-full bg-kumo-danger/20">
        <Icon name="warning" size={20} class="text-kumo-danger" />
      </div>
      <Dialog.Title class="text-xl font-semibold">Delete Project?</Dialog.Title>
    </div>
    <Dialog.Description class="text-kumo-subtle">
      This action cannot be undone. This will permanently delete the project
      and all associated data.
    </Dialog.Description>
    <div class="mt-8 flex justify-end gap-2">
      <Dialog.Close>
        {#snippet render({ props })}<Button variant="secondary" {...props}>Cancel</Button>{/snippet}
      </Dialog.Close>
      <Dialog.Close>
        {#snippet render({ props })}<Button variant="destructive" {...props}>Delete</Button>{/snippet}
      </Dialog.Close>
    </div>
  </Dialog>
</Dialog.Root>
