<script>
  import { Tooltip } from 'bits-ui';
  import { getContext, onDestroy } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import { tooltipVariants, KUMO_TOOLTIP_DEFAULT_VARIANTS } from './tooltip-variants.js';

  let {
    content,
    children,
    child: childProp = undefined,
    triggerAriaLabel = undefined,
    render = null,
    class: klass = '',
    className = '',
    side = KUMO_TOOLTIP_DEFAULT_VARIANTS.side,
    align = 'center',
    delay = 600,
    closeDelay = 0,
    disabled = false,
    container = undefined,
    open = $bindable(undefined),
    onOpenChange = undefined,
    ...rest
  } = $props();

  // `open + onOpenChange` follows the upstream controlled contract (same
  // pattern as Collapsible.svelte): when the `open` prop is defined the
  // parent owns the state and only `onOpenChange` is called; otherwise an
  // internal state is used.
  // bits-ui writes the open state through its bindable `open`, so the tooltip
  // needs to own it locally to be able to delay the close. `open` (the public
  // prop) stays a one-way contract for parent-controlled usage.
  let rootOpen = $state(false);

  const isOpen = $derived(rootOpen);

  // Parent-controlled mode: mirror the incoming prop into the local state.
  $effect(() => {
    if (open !== undefined) rootOpen = open;
  });

  // Upstream applies these defensive resets only when the trigger is the default
  // <button>; a custom `child`/`render` element keeps its own styles. Otherwise
  // `h-auto min-h-0 p-0 bg-transparent` would flatten a Button trigger to its
  // content height. Mirrors tooltip.tsx `!shouldUseRender`.
  const TRIGGER_RESETS =
    'm-0 inline-flex h-auto min-h-0 cursor-default items-center border-none bg-transparent p-0 shadow-none';
  const triggerClass = $derived(childProp ? 'cursor-default' : TRIGGER_RESETS);

  // `TooltipProvider` marks its subtree; when one exists the tooltip must NOT
  // inject its own provider, otherwise every tooltip gets a private provider and
  // the shared skip-delay grouping can never kick in.
  const hasOuterProvider = getContext('kumo-tooltip-provider') === true;

  let closeTimer = null;

  function cancelClose() {
    if (closeTimer !== null) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
  }

  function commitOpen(next) {
    rootOpen = next;
    if (onOpenChange) onOpenChange(next);
  }

  function handleOpenChange(next) {
    if (next) {
      cancelClose();
      commitOpen(true);
      return;
    }

    // bits-ui has no `closeDelay` prop (Base UI has it on the Trigger), so the
    // delay is implemented here: hold the tooltip open for `closeDelay` ms and
    // cancel the pending close if the pointer returns.
    if (closeDelay > 0) {
      rootOpen = true; // revert the write bits-ui just made
      cancelClose();
      closeTimer = setTimeout(() => {
        closeTimer = null;
        commitOpen(false);
      }, closeDelay);
      return;
    }

    commitOpen(false);
  }

  onDestroy(cancelClose);

  function handleTouchStart(event) {
    // Tooltip is hover-based on desktop; touch devices need an explicit toggle.
    if (event.cancelable) event.preventDefault();
    handleOpenChange(!isOpen);
  }
</script>

{#snippet disabledTrigger()}
  <span tabindex="-1" style="display: contents;">
    {@render children?.()}
  </span>
{/snippet}

{#snippet defaultChild({ props })}
  <button {...props} class={cn(TRIGGER_RESETS, props?.class)} aria-label={triggerAriaLabel}>
    {#if render}{@render render()}{:else}{@render children?.()}{/if}
  </button>
{/snippet}

{#snippet customChild(iProps)}
  {@render childProp({ props: { ...iProps.props, class: cn('cursor-default', iProps.props?.class) } })}
{/snippet}

{#snippet tooltipRoot()}
  <Tooltip.Root
    {...rest}
    bind:open={rootOpen}
    onOpenChange={handleOpenChange}
    delayDuration={delay}
  >
      <Tooltip.Trigger
        class={triggerClass}
        ontouchstart={handleTouchStart}
        child={childProp ? customChild : defaultChild}
      />
      <Tooltip.Portal {container}>
        <Tooltip.Content
          {side}
          {align}
          sideOffset={10}
          // bits-ui's TooltipContentState does not publish `role`, so the popup
          // rendered as a plain <div>: measured in the browser, the element exists
          // with data-state="delayed-open" but `[role="tooltip"]` matched nothing.
          // Base UI sets it, and without it screen readers never announce the
          // tooltip that `aria-describedby` points at.
          role="tooltip"
          class={cn(
            tooltipVariants({ side }),
            // Upstream constrains this to Base UI's `--available-width`. bits-ui
            // exposes the same measurement as `--bits-tooltip-content-available-width`,
            // so the Base UI variable resolved to `none` and long content ran off
            // the viewport instead of wrapping.
            'kumo-tooltip-popup max-w-[var(--bits-tooltip-content-available-width)]',
            klass,
            className,
          )}
        >
          <Tooltip.Arrow>
            {#snippet child({ props })}
              <span {...props}>
                <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
                  <path d="M9.66437 2.60207L4.80758 6.97318C4.07308 7.63423 3.11989 8 2.13172 8H0V10H20V8H18.5349C17.5468 8 16.5369 7.63423 15.8591 6.97318L11.0023 2.60207C10.6223 2.2598 10.0447 2.25979 9.66437 2.60207Z" class="fill-kumo-base" />
                  <path d="M8.99542 1.85876C9.75604 1.17425 10.9106 1.17422 11.6713 1.85878L16.5281 6.22989C17.0789 6.72568 17.7938 7.00001 18.5349 7.00001L15.89 7L11.0023 2.60207C10.6223 2.2598 10.0447 2.2598 9.66436 2.60207L4.77734 7L2.13171 7.00001C2.87284 7.00001 3.58774 6.72568 4.13861 6.22989L8.99542 1.85876Z" class="fill-kumo-arrow-edge" />
                  <path d="M10.3333 3.34539L5.47654 7.71648C4.55842 8.54279 3.36693 9 2.13172 9H0V8H2.13172C3.11989 8 4.07308 8 4.80758 6.97318L9.66437 2.60207C10.6223 2.2598 10.0447 2.25979 9.66437 2.60207L15.8591 6.97318C16.5369 7.63423 17.5468 8 18.5349 8H20V9H18.5349C17.2998 9 16.1083 8.54278 15.1901 7.71648L10.3333 3.34539Z" class="fill-kumo-arrow-stroke" />
                </svg>
              </span>
            {/snippet}
          </Tooltip.Arrow>
          {content}
        </Tooltip.Content>
      </Tooltip.Portal>
  </Tooltip.Root>
{/snippet}

{#if disabled}
  {@render disabledTrigger()}
{:else if hasOuterProvider}
  <!-- An outer TooltipProvider already groups this tooltip; wrapping again
       would give it a private provider and defeat skip-delay sharing. -->
  {@render tooltipRoot()}
{:else}
  <Tooltip.Provider delayDuration={delay}>
    {@render tooltipRoot()}
  </Tooltip.Provider>
{/if}
