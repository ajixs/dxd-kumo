<script>
  import { Button, Dialog } from '@dxd/kumo';
</script>

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet render({ props })}<Button {...props}>Open</Button>{/snippet}
  </Dialog.Trigger>
  <Dialog>
    <Dialog.Title>Title</Dialog.Title>
    <Dialog.Close>
      {#snippet render({ props })}<Button {...props}>Close</Button>{/snippet}
    </Dialog.Close>
  </Dialog>
</Dialog.Root>
