<script>
  // Minimal host so the Dialog audit can drive a real dialog without the docs page.
  import { Button, Dialog } from '../../src/lib/custom/index.js';

  let { role = 'dialog', disablePointerDismissal = false } = $props();
</script>

<Dialog.Root {role} {disablePointerDismissal}>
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
