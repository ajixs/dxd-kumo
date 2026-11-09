<script>
  // Fixture host for Dialog tests.
  import Dialog from '../../src/lib/custom/dialog-compound.js';

  let {
    open = true,
    role = 'dialog',
    size = 'base',
    disablePointerDismissal = false,
    onOpenChange = undefined,
  } = $props();
</script>

<Dialog.Root {open} {role} {onOpenChange} {disablePointerDismissal}>
  <Dialog.Trigger>Open dialog</Dialog.Trigger>
  <Dialog {size} class="p-8">
    <Dialog.Title>Fixture Title</Dialog.Title>
    <Dialog.Description>Fixture description text.</Dialog.Description>
    <Dialog.Close>Close</Dialog.Close>
  </Dialog>
</Dialog.Root>
