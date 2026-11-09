<script>
  import { setContext } from 'svelte';
  import { Dialog as BitsDialog, AlertDialog as BitsAlertDialog } from 'bits-ui';
  import { DIALOG_ROLE_CONTEXT_KEY } from './dialog-variants.js';

  /**
   * `Dialog.Root` — controls the open state of the dialog. Renders no element
   * of its own. `role="alertdialog"` swaps every child part onto the bits-ui
   * AlertDialog primitives (semantics: not dismissible via outside click).
   */
  let {
    role = 'dialog',
    open = $bindable(false),
    onOpenChange = undefined,
    onOpenChangeComplete = undefined,
    disablePointerDismissal = false,
    children,
    ...rest
  } = $props();

  // Share the role (and the outside-dismissal flag) with all dialog parts so
  // each one can swap its bits-ui primitive without prop drilling. Getters
  // keep the context value in sync with the reactive props.
  function closeDialog() {
    // `open` is `bind:open` on the bits-ui root, so updating it here flows
    // back down to the dialog. Consumers that did not bind `open` simply
    // get the onOpenChange callback and keep controlling the state.
    open = false;
  }

  setContext(DIALOG_ROLE_CONTEXT_KEY, {
    get role() {
      return role;
    },
    get disablePointerDismissal() {
      return disablePointerDismissal;
    },
    get closeDialog() {
      return closeDialog;
    },
  });
</script>

{#if role === 'alertdialog'}
  <BitsAlertDialog.Root bind:open {onOpenChange} onOpenChangeComplete={onOpenChangeComplete} {...rest}>
    {@render children?.()}
  </BitsAlertDialog.Root>
{:else}
  <BitsDialog.Root bind:open {onOpenChange} onOpenChangeComplete={onOpenChangeComplete} {...rest}>
    {@render children?.()}
  </BitsDialog.Root>
{/if}

