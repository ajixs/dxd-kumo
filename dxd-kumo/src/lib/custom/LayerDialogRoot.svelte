<script>
  // `LayerDialog.Root` — controls the open state of the layer dialog and
  // shares the responsive/desktop flag, `dismissDisabled` and the alert flag
  // with every child part via Svelte context (upstream uses React context).
  // The mobile-first "bottom sheet / centered dialog" layout lives in
  // LayerDialog.Content; the Root only owns state and dismissal blocking.
  import { setContext } from 'svelte';
  import { Dialog as BitsDialog, AlertDialog as BitsAlertDialog } from 'bits-ui';
  import { LAYER_DIALOG_CONTEXT_KEY } from './layer-dialog-variants.js';

  let {
    alert = false,
    open = $bindable(false),
    onOpenChange = undefined,
    onOpenChangeComplete = undefined,
    dismissDisabled = false,
    disablePointerDismissal = false,
    children,
    ...rest
  } = $props();

  // Responsive flag mirroring upstream's `useMediaQuery('(min-width: 640px)')`
  // with `defaultMatches: false`. Read synchronously at init so the first
  // render matches the viewport, then keep it in sync.
  let isDesktop = $state(false);
  const mediaQuery =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(min-width: 640px)')
      : null;
  isDesktop = mediaQuery ? mediaQuery.matches : false;

  $effect(() => {
    if (!mediaQuery) return;
    const update = () => {
      isDesktop = mediaQuery.matches;
    };
    update();
    mediaQuery.addEventListener('change', update);
    return () => mediaQuery.removeEventListener('change', update);
  });

  // Getters keep the context value in sync with the reactive props.
  setContext(LAYER_DIALOG_CONTEXT_KEY, {
    get alert() {
      return alert;
    },
    get dismissDisabled() {
      return dismissDisabled;
    },
    get disablePointerDismissal() {
      return disablePointerDismissal;
    },
    get isDesktop() {
      return isDesktop;
    },
  });
</script>

{#if alert}
  <!-- Alerts mirror Base UI's AlertDialog.Root: always modal, never
       dismissible via outside press, Escape still cancels. -->
  <BitsAlertDialog.Root bind:open {onOpenChange} onOpenChangeComplete={onOpenChangeComplete} {...rest}>
    {@render children?.()}
  </BitsAlertDialog.Root>
{:else}
  <BitsDialog.Root bind:open {onOpenChange} onOpenChangeComplete={onOpenChangeComplete} {...rest}>
    {@render children?.()}
  </BitsDialog.Root>
{/if}
