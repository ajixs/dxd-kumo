<script>
  import { getContext } from 'svelte';
  import { Dialog as BitsDialog, AlertDialog as BitsAlertDialog } from 'bits-ui';
  import { DIALOG_ROLE_CONTEXT_KEY } from './dialog-variants.js';

  /** `Dialog.Title` — a heading that labels the dialog for accessibility. */
  let { children, ...rest } = $props();

  const role = $derived(getContext(DIALOG_ROLE_CONTEXT_KEY)?.role ?? 'dialog');
</script>

{#if role === 'alertdialog'}
  <BitsAlertDialog.Title {...rest}>{@render children?.()}</BitsAlertDialog.Title>
{:else}
  <BitsDialog.Title {...rest}>{@render children?.()}</BitsDialog.Title>
{/if}
