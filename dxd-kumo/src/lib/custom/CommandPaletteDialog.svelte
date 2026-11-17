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
    // Accessible name for the modal. A `role="dialog"` without a name is
    // announced as just "dialog", which tells a screen reader user nothing about
    // what opened. Upstream ships it unnamed; see the note in the markup below.
    label = 'Command palette',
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
        <!--
          aria-label is a deliberate addition. Measured in the browser's
          accessibility tree before this change: the dialog node had an empty
          name, and so did the listbox. Upstream has the same gap — there is no
          aria-label anywhere in command-palette.tsx — so a screen reader
          announces the palette as an unnamed dialog. The visible "Commands" text
          on the page is a GroupLabel inside the list, not a dialog title, so it
          cannot label the dialog.
        -->
        <BitsDialog.Content
          aria-label={label}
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
