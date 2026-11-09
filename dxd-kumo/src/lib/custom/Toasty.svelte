<script>
  // Port of the upstream `Toasty` provider: renders app content plus a fixed
  // toast viewport in the bottom-right corner. Upstream wraps
  // `@base-ui/react/toast` (viewport portal + stacking/swipe); bits-ui has no
  // toast primitive, so the viewport, enter/exit transitions and the bump
  // animation are implemented directly with Svelte transitions + CSS.
  import './toast.css';
  import { fly } from 'svelte/transition';
  import { cn } from '../../utils/cn.js';
  import { resolveVariant } from '../../utils/resolve-variant.js';
  import Button from './Button.svelte';
  import Icon from './Icon.svelte';
  import {
    createKumoToastManager,
    provideToastManager,
  } from './toast-manager.svelte.js';
  import {
    toastVariants,
    KUMO_TOAST_VARIANTS,
    KUMO_TOAST_DEFAULT_VARIANTS,
    TOAST_CLOSE_CLASSES,
    TOAST_BACKGROUND_CLASSES,
    KUMO_TOAST_EXIT_MS,
  } from './toast-variants.js';

  let {
    children = undefined,
    toastManager = undefined,
    container = undefined,
  } = $props();

  const manager = toastManager ?? createKumoToastManager();
  provideToastManager(manager);

  // Attach the manager to the portal container when one is given.
  let viewportEl = $state(null);
  $effect(() => {
    if (!container || !viewportEl) return;
    const target =
      typeof container === 'function' ? container() : container;
    if (target && viewportEl.parentElement !== target) {
      target.appendChild(viewportEl);
    }
  });

  // The root owns the slide transition and the inner surface owns the bump,
  // so a bump never cancels an in-progress slide-in.
  function getBumpAnimation(toast) {
    const updateKey = toast.updateKey ?? 0;
    if (updateKey <= 0) return false;
    return updateKey % 2 === 0
      ? 'animate-toast-bump-alternate'
      : 'animate-toast-bump';
  }

  function getVariantIcon(variant) {
    if (!variant || variant === 'default') return null;
    const variantConfig = resolveVariant(
      KUMO_TOAST_VARIANTS.variant,
      variant,
      KUMO_TOAST_DEFAULT_VARIANTS.variant
    );
    return variantConfig.icon ?? null;
  }
</script>

{@render children?.()}

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div
  bind:this={viewportEl}
  class="fixed top-auto right-4 bottom-4 z-1 mx-auto flex w-[calc(100%-2rem)] flex-col-reverse sm:right-8 sm:bottom-8 sm:w-[340px]"
  data-kumo-component="ToastViewport"
  aria-live="polite"
>
  {#each manager.toasts as toast (toast.id)}
    <div
      class="relative mb-3 last:mb-0"
      transition:fly={{ y: 24, duration: KUMO_TOAST_EXIT_MS }}
      role="status"
    >
      <div
        data-kumo-part="surface"
        class={cn(
          'relative h-full w-full',
          toastVariants({ variant: toast.variant }),
          getBumpAnimation(toast)
        )}
      >
        <div
          class={cn(
            'absolute inset-0 rounded-xl bg-kumo-base/90',
            toast.variant && TOAST_BACKGROUND_CLASSES[toast.variant]
          )}
        ></div>
        <div class="isolate flex flex-col gap-1">
          {#if toast.content}
            {@render toast.content()}
          {:else}
            <div class="flex items-start gap-2">
              {#if getVariantIcon(toast.variant)}
                {@const iconName = getVariantIcon(toast.variant)}
                <span
                  data-toast-icon
                  class="mt-0.5 h-4 w-4 shrink-0"
                >
                  <Icon name={iconName} class="h-4 w-4" />
                </span>
              {/if}
              <div class="flex flex-col gap-1 overflow-hidden pr-6">
                {#if toast.title}
                  <div
                    data-toast-title
                    class="text-[0.975rem] leading-5 font-medium text-kumo-default"
                  >
                    {toast.title}
                  </div>
                {/if}
                {#if toast.description}
                  <div class="text-[0.925rem] leading-5 text-kumo-default/70">
                    {toast.description}
                  </div>
                {/if}
                {#if toast.actions?.length}
                  <div class="mt-2 flex min-w-0 flex-nowrap gap-2 p-px">
                    {#each toast.actions as action}
                      <Button {...action}>
                        {action.children ?? null}
                      </Button>
                    {/each}
                  </div>
                {/if}
              </div>
            </div>
          {/if}
          <Button
            variant="ghost"
            size="sm"
            shape="square"
            aria-label="Close"
            data-kumo-part="close"
            class={cn(
              'absolute top-2 right-2 size-5 rounded text-kumo-subtle hover:bg-current/15',
              toast.variant && TOAST_CLOSE_CLASSES[toast.variant]
            )}
            onclick={() => manager.remove(toast.id)}
          >
            {#snippet icon()}<Icon name="x" class="h-3 w-3" />{/snippet}
          </Button>
        </div>
      </div>
    </div>
  {/each}
</div>
