<script>
  // `LayerDialog.Content` — portals the backdrop and popup and validates the
  // composition. Upstream collects the React children (Title, Description,
  // Body, Actions) and distributes them into the body layout; Svelte snippets
  // cannot be inspected, so each slot component registers itself into the
  // reactive `slots` object below during a hidden registration pass, and the
  // visible layout then renders the registered snippets.
  import { getContext, setContext } from 'svelte';
  import { Dialog as BitsDialog, AlertDialog as BitsAlertDialog } from 'bits-ui';
  import { mergeProps } from 'svelte-toolbelt';
  import LayerCard from './LayerCard.svelte';
  import LayerCardPrimary from './LayerCardPrimary.svelte';
  import Button from './Button.svelte';
  import Icon from './Icon.svelte';
  import Text from './Text.svelte';
  import { cn } from '../../utils/cn.js';
  import {
    KUMO_LAYER_DIALOG_DEFAULT_VARIANTS,
    LAYER_DIALOG_CONTEXT_KEY,
    LAYER_DIALOG_PORTAL_KEY,
    LAYER_DIALOG_SLOTS_KEY,
    LAYER_DIALOG_COMPOSITION_ERROR,
    LAYER_DIALOG_ALERT_COMPOSITION_ERROR,
    CONDENSE_MIN_OVERFLOW,
    SCROLL_THRESHOLD,
    layerDialogPopupClasses,
    layerDialogViewportClasses,
  } from './layer-dialog-variants.js';

  let {
    children,
    container: containerProp = undefined,
    size = KUMO_LAYER_DIALOG_DEFAULT_VARIANTS.size,
    verticalAlign = KUMO_LAYER_DIALOG_DEFAULT_VARIANTS.verticalAlign,
    closeLabel = undefined,
  } = $props();

  const rootCtx =
    getContext(LAYER_DIALOG_CONTEXT_KEY) ?? {
      alert: false,
      dismissDisabled: false,
      disablePointerDismissal: false,
      isDesktop: false,
    };
  const locale = getContext('kumo-locale');
  const isAlert = $derived(rootCtx.alert);
  const dismissDisabled = $derived(rootCtx.dismissDisabled);
  const isDesktop = $derived(rootCtx.isDesktop);

  // Registration object for the slot components rendered inside `children`.
  const slots = $state({
    title: null,
    description: null,
    body: null,
    actions: null,
    compositionError: isAlert
      ? LAYER_DIALOG_ALERT_COMPOSITION_ERROR
      : LAYER_DIALOG_COMPOSITION_ERROR,
  });
  setContext(LAYER_DIALOG_SLOTS_KEY, slots);

  // Alternate action menus render into the same portal container as the
  // dialog itself (mirrors upstream's LayerDialogPortalContainerContext).
  const container = $derived(containerProp);
  setContext(LAYER_DIALOG_PORTAL_KEY, {
    get container() {
      return container;
    },
  });

  // Upstream validates the composition (exactly one Title and Body, at most
  // one Description and Actions, and Actions required for alerts). Duplicate
  // registrations throw inside the slot components themselves; the remaining
  // rules are enforced here, after the registration pass has rendered.
  const validation = $derived(() => {
    if (!slots.title || !slots.body) throw new Error(slots.compositionError);
    if (isAlert && !slots.actions) throw new Error(slots.compositionError);
    return true;
  });

  const viewportClasses = $derived(layerDialogViewportClasses(verticalAlign));
  const popupClasses = $derived(
    cn(
      layerDialogPopupClasses(size),
      'transition-[transform,opacity] duration-200 data-[state=closed]:opacity-0 data-[state=closed]:translate-y-full sm:data-[state=closed]:translate-y-1',
    ),
  );

  const showCloseButton = $derived(!slots.actions);
  const effectiveCloseLabel = $derived(
    closeLabel ?? locale?.layerDialog?.close ?? 'Close',
  );
  const dismissLabel = $derived(
    slots.actions?.dismissLabel ??
      (isAlert ? (locale?.layerDialog?.cancel ?? 'Cancel') : (locale?.layerDialog?.close ?? 'Close')),
  );

  // --- Body scroll state: condense the description once scrolled ---
  let condensed = $state(false);
  let descriptionClipEl = $state(null);
  let viewportEl = $state(null);

  function updateScrollMetrics(el) {
    // Emulate Base UI's ScrollArea overflow CSS variables: the top fade
    // falls back to 0px so the first row stays visible while opened at the
    // top of the content.
    const overflowY = Math.max(0, el.scrollHeight - el.clientHeight);
    el.style.setProperty('--scroll-area-overflow-y-start', '0px');
    el.style.setProperty('--scroll-area-overflow-y-end', `${overflowY}px`);
  }

  function handleScroll(event) {
    const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;
    const scrolled = scrollTop > SCROLL_THRESHOLD;

    if (!scrolled) {
      condensed = false;
      return;
    }
    if (condensed) return;

    // Collapsing the description hands its height to the viewport, which
    // shrinks the scroll range. If the content only barely overflows, that
    // shrink would clamp scrollTop back under the threshold and re-expand
    // the description, so only condense when enough overflow survives the
    // collapse.
    const descriptionHeight = descriptionClipEl?.offsetHeight ?? 0;
    const overflowAfterCollapse = scrollHeight - clientHeight - descriptionHeight;
    if (overflowAfterCollapse > CONDENSE_MIN_OVERFLOW) condensed = true;
  }

  $effect(() => {
    if (viewportEl) updateScrollMetrics(viewportEl);
  });
</script>

{#snippet titleNode()}
  {#if slots.title}
    {#if isAlert}
      <BitsAlertDialog.Title>
        <Text as="h2" variant="heading" class="font-medium">{@render slots.title()}</Text>
      </BitsAlertDialog.Title>
    {:else}
      <BitsDialog.Title>
        <Text as="h2" variant="heading" class="font-medium">{@render slots.title()}</Text>
      </BitsDialog.Title>
    {/if}
  {/if}
{/snippet}

{#snippet descriptionNode()}
  {#if isAlert}
    <BitsAlertDialog.Description>
      {@render slots.description()}
    </BitsAlertDialog.Description>
  {:else}
    <BitsDialog.Description>
      {@render slots.description()}
    </BitsDialog.Description>
  {/if}
{/snippet}

{#snippet descriptionFallback()}
  {#if isAlert}
    <BitsAlertDialog.Description render={undefined}>
      <div>{@render slots.body()}</div>
    </BitsAlertDialog.Description>
  {:else}
    <BitsDialog.Description>
      <div>{@render slots.body()}</div>
    </BitsDialog.Description>
  {/if}
{/snippet}

{#snippet closeIconNode()}
  <Icon name="x" size={15} />
{/snippet}

{#snippet closeIconButton(iProps)}
  <Button
    {...iProps.props}
    aria-label={effectiveCloseLabel}
    class="-mt-1.5 -mr-1.5 rounded-lg"
    disabled={dismissDisabled}
    icon={closeIconNode}
    shape="square"
    size="sm"
    variant="ghost"
  />
{/snippet}

{#snippet dismissButtonNode(iProps)}
  <Button
    {...iProps.props}
    class="hover:bg-kumo-fill/50"
    disabled={dismissDisabled}
    variant={isDesktop ? 'ghost' : 'secondary'}
  >
    {dismissLabel}
  </Button>
{/snippet}

{#snippet actionsLayout()}
  <div
    class={cn(
      'flex w-full items-center justify-between gap-2',
      isDesktop && 'shrink-0 pt-1.75',
    )}
  >
    {#if isAlert}
      <BitsAlertDialog.Cancel child={dismissButtonNode} />
    {:else}
      <BitsDialog.Close child={dismissButtonNode} />
    {/if}
    <!-- `Actions` may be used with no children at all — a dialog whose footer is
         just the automatic dismiss button, configured through `dismissLabel`.
         Rendering `children` unconditionally threw `invalid_snippet` in that case
         and the whole dialog failed to open. -->
    {#if slots.actions?.children}{@render slots.actions.children()}{/if}
  </div>
{/snippet}

{#snippet bodyLayout()}
  <LayerCardPrimary class="min-h-0 flex-1 gap-0 p-0">
    <div class="z-10 flex shrink-0 items-start justify-between gap-4 rounded-t-lg bg-kumo-base px-4 py-4 sm:px-4.5">
      <div class="flex min-w-0 flex-col">
        {@render titleNode()}
        {#if slots.description}
          <!-- grid-template-rows 1fr -> 0fr animates an auto-height row,
               which plain height cannot. The description stays in the DOM so
               aria-describedby keeps working while it is clipped. -->
          <div
            class={cn(
              'grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none',
              condensed ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100',
            )}
            data-condensed={condensed || undefined}
          >
            <div bind:this={descriptionClipEl} class="min-h-0 overflow-hidden">
              <div class="pt-1">{@render descriptionNode()}</div>
            </div>
          </div>
        {/if}
      </div>
      {#if showCloseButton}
        {#if isAlert}
          <BitsAlertDialog.Cancel child={closeIconButton} />
        {:else}
          <BitsDialog.Close child={closeIconButton} />
        {/if}
      {/if}
    </div>
    <div class="relative flex min-h-0 flex-1 flex-col">
      <div
        bind:this={viewportEl}
        class="no-scrollbar min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-none [mask-image:linear-gradient(to_bottom,transparent_0,black_min(24px,var(--scroll-area-overflow-y-start,0px)),black_calc(100%-min(24px,var(--scroll-area-overflow-y-end,24px))),transparent_100%)]"
        onscroll={handleScroll}
      >
        <!-- pt-0.5 keeps a first-child control's ring-drawn border and
             1.5px focus ring inside the viewport, which clips its edges. -->
        <div
          class={cn(
            'pt-0.5',
            isDesktop ? 'px-4.5 pb-4.5' : 'px-4 pb-4',
          )}
        >
          {#if slots.description}
            {@render slots.body()}
          {:else}
            <!-- Without an explicit Description slot, the body copy describes
                 the dialog so assistive tech still announces the consequence
                 text for alerts. -->
            {@render descriptionFallback()}
          {/if}
        </div>
      </div>
    </div>
    {#if !isDesktop && slots.actions}
      <div class="shrink-0 border-t border-kumo-hairline p-4">
        {@render actionsLayout()}
      </div>
    {/if}
  </LayerCardPrimary>
{/snippet}

{#snippet popupChild(iProps)}
  <div
    {...mergeProps(iProps.props, {
      'data-kumo-component': 'LayerDialog',
      'data-kumo-part': 'content',
      class: popupClasses,
    })}
  >
    <LayerCard class="flex max-h-[85dvh] min-h-0 w-full flex-col overflow-hidden rounded-none bg-kumo-elevated p-1.5 shadow-[0_20px_25px_-5px_rgb(0_0_0/0.03),0_8px_10px_-6px_rgb(0_0_0/0.03)] max-sm:border-t max-sm:border-kumo-hairline max-sm:shadow-xs max-sm:ring-0 sm:max-h-full sm:rounded-xl">
      {#if !isDesktop && !isAlert}
        <div aria-hidden="true" class="flex justify-center pt-1.5 pb-3">
          <div class="h-1 w-10 rounded-full bg-kumo-fill"></div>
        </div>
      {/if}
      <div class="flex min-h-0 flex-col overflow-visible">
        {@render bodyLayout()}
        {#if isDesktop}{@render actionsLayout()}{/if}
      </div>
    </LayerCard>
  </div>
{/snippet}

<!-- Hidden registration pass: Title/Description/Body/Actions register their
     snippets here; they render no markup of their own. -->
<div hidden aria-hidden="true" data-layer-dialog-slots="">{@render children?.()}</div>

{#if true}
  {@const _ = validation()}
{/if}

{#if isAlert}
  <BitsAlertDialog.Portal to={container ?? undefined}>
    <BitsAlertDialog.Overlay
      class="fixed inset-0 z-40 bg-kumo-recessed opacity-80 transition-all duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0"
      data-layer-dialog-backdrop
    />
    <div class={viewportClasses}>
      <BitsAlertDialog.Content
        child={popupChild}
        escapeKeydownBehavior={dismissDisabled ? 'ignore' : undefined}
        interactOutsideBehavior="ignore"
      />
    </div>
  </BitsAlertDialog.Portal>
{:else}
  <BitsDialog.Portal to={container ?? undefined}>
    <BitsDialog.Overlay
      class="fixed inset-0 z-40 bg-kumo-recessed opacity-80 transition-all duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0"
      data-layer-dialog-backdrop
    />
    <div class={viewportClasses}>
      <BitsDialog.Content
        child={popupChild}
        escapeKeydownBehavior={dismissDisabled ? 'ignore' : undefined}
        interactOutsideBehavior={
          dismissDisabled || rootCtx.disablePointerDismissal ? 'ignore' : 'close'
        }
      />
    </div>
  </BitsDialog.Portal>
{/if}

<!-- `.no-scrollbar` is GLOBAL (src/lib/styles/binding.css). It used to live here
     as a component-scoped style, which silently did nothing for the other two
     components that use the class (Empty, SidebarContent). -->

