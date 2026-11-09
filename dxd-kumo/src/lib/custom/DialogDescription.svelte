<script>
  import { getContext } from 'svelte';
  import { Dialog as BitsDialog, AlertDialog as BitsAlertDialog } from 'bits-ui';
  import { DIALOG_ROLE_CONTEXT_KEY } from './dialog-variants.js';

  /** `Dialog.Description` — a paragraph providing additional context. */
  let { children, ...rest } = $props();

  const role = $derived(getContext(DIALOG_ROLE_CONTEXT_KEY)?.role ?? 'dialog');
</script>

{#if role === 'alertdialog'}
  <BitsAlertDialog.Description {...rest}>
    {@render children?.()}
  </BitsAlertDialog.Description>
{:else}
  <BitsDialog.Description {...rest}>
    {@render children?.()}
  </BitsDialog.Description>
{/if}
