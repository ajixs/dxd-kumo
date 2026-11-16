<script>
  import { Tooltip } from 'bits-ui';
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
  let innerOpen = $state(false);

  const isOpen = $derived(open !== undefined ? open : innerOpen);

  // Upstream applies these defensive resets only when the trigger is the default
  // <button>; a custom `child`/`render` element keeps its own styles. Otherwise
  // `h-auto min-h-0 p-0 bg-transparent` would flatten a Button trigger to its
  // content height. Mirrors tooltip.tsx `!shouldUseRender`.
  const TRIGGER_RESETS =
    'm-0 inline-flex h-auto min-h-0 cursor-default items-center border-none bg-transparent p-0 shadow-none';
  const triggerClass = $derived(childProp ? 'cursor-default' : TRIGGER_RESETS);

  function handleOpenChange(next) {
    if (open !== undefined && onOpenChange !== undefined) {
      onOpenChange(next);
      return;
    }
    if (open !== undefined) {
      open = next;
    } else {
      innerOpen = next;
      // A bound parent may intentionally start at `undefined`; assigning
      // here propagates the first interaction without changing plain
      // uncontrolled rendering semantics.
      open = next;
    }
    onOpenChange?.(next);
  }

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

{#if disabled}
  {@render disabledTrigger()}
{:else}
  <Tooltip.Provider {closeDelay} delayDuration={delay}>
    <Tooltip.Root {...rest} open={isOpen} onOpenChange={handleOpenChange}>
      <Tooltip.Trigger
        class={triggerClass}
        ontouchstart={handleTouchStart}
        child={childProp ? customChild : defaultChild}
      />
      <Tooltip.Portal {container}>
        <Tooltip.Content {side} {align} sideOffset={10} class={cn(tooltipVariants({ side }), 'kumo-tooltip-popup max-w-[var(--available-width)]', klass, className)}>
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
  </Tooltip.Provider>
{/if}
