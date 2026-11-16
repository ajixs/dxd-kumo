<script>
  import { mergeProps } from 'svelte-toolbelt';
  import { cn } from '../../utils/cn.js';

  let { children, class: klass = '', ...rest } = $props();

  const popupClass = $derived(cn(
    'group/menu max-h-[var(--bits-dropdown-menu-content-available-height,var(--bits-menu-content-available-height,var(--bits-floating-available-height)))] min-w-36 overflow-y-auto rounded-lg bg-kumo-control p-1.5 text-kumo-default shadow-lg ring ring-kumo-line outline-hidden',
    'origin-[var(--bits-dropdown-menu-content-transform-origin,var(--bits-menu-content-transform-origin,var(--bits-floating-transform-origin)))] transition-[transform,scale,opacity] duration-150 motion-reduce:transition-none',
    'data-[state=open]:scale-100 data-[state=closed]:scale-95 data-[state=closed]:opacity-0',
    klass,
  ));
</script>

<!-- DropdownMenu.Popup — the styled menu surface.

     Bits UI 2.x exposes `Content` rather than a standalone `Popup` primitive, so
     this part is an adaptation: the positional layer (`Positioner`) hands its
     props to the surface here, which renders it with Kumo's popup styling. It
     behaves exactly like `DropdownMenu.Content`, where callers keep using that
     shorthand for a composed portal/positioner/popup. -->

<div {...mergeProps(rest, {
  'data-kumo-component': 'DropdownMenu',
  'data-kumo-part': 'popup',
  class: popupClass,
})}>
  {@render children?.()}
</div>
