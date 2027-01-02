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
  let wrapperEl = $state(null);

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

  // Mobile submenus often cannot fit beside the parent menu: when neither
  // left nor right has enough room the primitive keeps the preferred side and
  // lets the popup run past the viewport. Clamp the floating wrapper inside the
  // viewport instead (it may overlap the parent menu, which is the standard
  // narrow-screen trade-off).
  function clampToViewport() {
    const el = wrapperEl;
    if (!el || typeof window === 'undefined') return;
    const raw = el.style.transform;
    const match = raw.match(/translate\(([-\d.]+)px,\s*([-\d.]+)px\)/);
    if (!match) return;
    const margin = 8;
    const rect = el.getBoundingClientRect();
    let dx = 0;
    if (rect.right > window.innerWidth - margin) dx = window.innerWidth - margin - rect.right;
    if (rect.left + dx < margin) dx = margin - rect.left;
    if (Math.abs(dx) < 0.5) return;
    const x = parseFloat(match[1]) + dx;
    const y = parseFloat(match[2]);
    el.style.transform = `translate(${x}px, ${y}px)`;
  }

  $effect(() => {
    const el = wrapperEl;
    if (!el) return;
    let timer = 0;
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(clampToViewport, 0);
    };
    const observer = new MutationObserver(schedule);
    observer.observe(el, { attributes: true, attributeFilter: ['style'] });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
    };
  });
</script>

<BitsMenu.Portal to={container}>
  {#snippet contentChild(iProps)}
    {#if iProps.props['data-side'] !== side}
      {side = iProps.props['data-side']}
    {/if}
    <div {...iProps.wrapperProps} bind:this={wrapperEl}>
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
