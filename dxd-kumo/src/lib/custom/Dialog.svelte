<script>
  import { getContext } from 'svelte';
  import { Dialog as BitsDialog, AlertDialog as BitsAlertDialog } from 'bits-ui';
  import LayerCard from './LayerCard.svelte';
  import { cn } from '../../utils/cn.js';
  import {
    dialogVariants,
    DIALOG_ROLE_CONTEXT_KEY,
  } from './dialog-variants.js';

  /**
   * The main dialog container that renders the modal backdrop and popup
   * (upstream `DialogContent`). `children` holds the dialog content —
   * typically `Dialog.Title`, `Dialog.Description`, `Dialog.Close` and
   * action buttons.
   */
  let {
    size = 'base',
    class: className = '',
    style = '',
    container = undefined,
    children,
  } = $props();

  const ctx = $derived(
    getContext(DIALOG_ROLE_CONTEXT_KEY) ?? {
      role: 'dialog',
      disablePointerDismissal: false,
    }
  );
  const isAlert = $derived(ctx.role === 'alertdialog');
  const popupProps = $derived(
    ctx.disablePointerDismissal
      ? { interactOutsideBehavior: 'ignore' }
      : {}
  );

  // Serialized inline styles (upstream passes them as a CSSProperties object).
  const popupStyle = $derived(
    [
      'transition-property: scale, opacity',
      'transition-timing-function: var(--default-transition-timing-function)',
      '--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.03), 0 8px 10px -6px rgb(0 0 0 / 0.03)',
      style,
    ]
      .filter(Boolean)
      .join('; ')
  );

  // Backdrop dismissal is owned by bits-ui's DismissibleLayer, which decides
  // "outside" from the pointer's coordinates vs the panel rect and then routes
  // the close through the root's `open` setter — the only path that also fires
  // `onOpenChange`. An earlier `onclick` on the overlay closed the dialog by
  // writing `open = false` directly, which skipped that setter: the panel
  // disappeared but controlled consumers never got the callback. Removed.
</script>

{#if isAlert}
  <BitsAlertDialog.Portal to={container ?? undefined}>
    <BitsAlertDialog.Overlay
      class="fixed inset-0 bg-kumo-recessed opacity-80 transition-all duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0"
    />
    <LayerCard class={cn(dialogVariants({ size }), className)}>
      {#snippet render({ className: layerClasses })}
        <BitsAlertDialog.Content
          class={layerClasses}
          style={popupStyle}
          {...popupProps}
        >
          {@render children?.()}
        </BitsAlertDialog.Content>
      {/snippet}
    </LayerCard>
  </BitsAlertDialog.Portal>
{:else}
  <BitsDialog.Portal to={container ?? undefined}>
    <BitsDialog.Overlay
      class="fixed inset-0 bg-kumo-recessed opacity-80 transition-all duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0"
    />
    <LayerCard class={cn(dialogVariants({ size }), className)}>
      {#snippet render({ className: layerClasses })}
        <BitsDialog.Content
          class={layerClasses}
          style={popupStyle}
          {...popupProps}
        >
          {@render children?.()}
        </BitsDialog.Content>
      {/snippet}
    </LayerCard>
  </BitsDialog.Portal>
{/if}
