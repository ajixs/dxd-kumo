<script>
  import { Button, Dialog } from '@dxd/kumo';
</script>

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet render({ props })}<Button {...props}>Open</Button>{/snippet}
  </Dialog.Trigger>
  <Dialog class="p-6">
    <Dialog.Title>Confirm Action</Dialog.Title>
    <Dialog.Description>This cannot be undone.</Dialog.Description>
    <Dialog.Close>
      {#snippet render({ props })}<Button variant="secondary" {...props}>Close</Button>{/snippet}
    </Dialog.Close>
  </Dialog>
</Dialog.Root>
