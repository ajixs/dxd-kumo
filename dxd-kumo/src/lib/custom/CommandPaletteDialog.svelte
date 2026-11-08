<script>
  // CommandPaletteDialog — port of upstream CommandPalette.Dialog.
  // Modal wrapper (backdrop, Esc, portal) on top of the bits-ui Dialog,
  // with LayerCard as the Dialog.Content.
  // Provider DialogContext: { onClose } → onOpenChange(false).
  import { setContext } from 'svelte';
  import { Dialog as BitsDialog } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import LayerCard from './LayerCard.svelte';

  let {
    open,
    onOpenChange,
    onBackdropClick = undefined,
    container = undefined,
    children,
  } = $props();

  function handleBackdropClick(e) {
    if (onBackdropClick) {
      onBackdropClick(e);
    } else {
      onOpenChange(false);
    }
  }

  function handleClose() {
    onOpenChange(false);
  }

  setContext('kumo-command-palette-dialog', {
    onClose: handleClose,
  });
</script>

<BitsDialog.Root {open} {onOpenChange} modal>
  <BitsDialog.Portal to={container}>
    <BitsDialog.Overlay
      class="fixed inset-0 bg-kumo-overlay opacity-80 transition-all duration-150"
      onclick={handleBackdropClick}
    />
    <LayerCard>
      {#snippet render({ className })}
        <BitsDialog.Content
          class={cn(
            'fixed top-[10vh] left-1/2 w-full max-w-2xl -translate-x-1/2',
            'overflow-hidden rounded-lg',
            className,
          )}
          style="transition-property: scale, opacity; transition-timing-function: var(--default-transition-timing-function);"
        >
          {@render children?.()}
        </BitsDialog.Content>
      {/snippet}
    </LayerCard>
  </BitsDialog.Portal>
</BitsDialog.Root>
