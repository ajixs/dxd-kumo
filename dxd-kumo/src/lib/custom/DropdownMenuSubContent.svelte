<script>
  import { DropdownMenu as BitsMenu } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { mergeProps } from 'svelte-toolbelt';
  import { offsetsForSide } from './dropdown-offsets.js';

  let {
    children,
    class: klass = '',
    container = undefined,
    sideOffset: callerSideOffset = undefined,
    alignOffset: callerAlignOffset = undefined,
    onPlaced: callerOnPlaced = undefined,
    ...rest
  } = $props();

  /** Resolved popup side from the primitive (via `child` snippet props). */
  let side = $state(undefined);

  const popupClass = $derived(cn(
    'group/menu max-h-[var(--bits-dropdown-menu-content-available-height,var(--bits-menu-content-available-height,var(--bits-floating-available-height)))] min-w-36 overflow-y-auto rounded-lg bg-kumo-control p-1.5 text-kumo-default shadow-lg ring ring-kumo-line outline-hidden',
    'origin-[var(--bits-dropdown-menu-content-transform-origin,var(--bits-menu-content-transform-origin,var(--bits-floating-transform-origin)))] transition-[transform,scale,opacity] duration-150 motion-reduce:transition-none',
    'data-[state=closed]:scale-95 data-[state=closed]:opacity-0',
    klass,
  ));

  // Bits UI only accepts numeric `sideOffset`/`alignOffset`, but exposes the
  // resolved placement as `data-side` on the content element. This component
  // tracks that side from the primitive's `child` snippet props and maps it to
  // numeric offsets. The caller's explicit values always win over the map, and
  // the `{#if}` guard means `side` only updates when `data-side` actually
  // changes — each layout flip triggers the pure mapping once, with no feedback
  // loop.
  const sideOffset = $derived(callerSideOffset ?? offsetsForSide(side).sideOffset);
  const alignOffset = $derived(callerAlignOffset ?? offsetsForSide(side).alignOffset);

  // Compose the caller's `onPlaced`: it fires after the primitive places the
  // popup, so map it into the abstracted effect.
  function handlePlaced() {
    callerOnPlaced?.();
  }
</script>

<BitsMenu.Portal to={container}>
  {#snippet contentChild(iProps)}
    {#if iProps.props['data-side'] !== side}
      {side = iProps.props['data-side']}
    {/if}
    <div {...iProps.wrapperProps}>
      <div {...mergeProps(iProps.props, {
        'data-kumo-component': 'DropdownMenu',
        'data-kumo-part': 'submenu-content',
        'data-kumo-side-offset': sideOffset,
        'data-kumo-align-offset': alignOffset,
        class: popupClass,
      })}>
        {@render children?.()}
      </div>
    </div>
  {/snippet}
  <BitsMenu.SubContent {sideOffset} {alignOffset} onPlaced={handlePlaced} {...rest} child={contentChild} />
</BitsMenu.Portal>
