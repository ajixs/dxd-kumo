<script>
  import { Popover as BitsPopover } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { KUMO_POPOVER_DEFAULT_VARIANTS } from './popover-variants.js';

  /**
   * `Popover.Positioner` — wrapper positioning 1:1 dengan upstream
   * `PopoverPositioner` (popover.tsx L163-171): meneruskan `side`
   * (default "bottom") dan `sideOffset` (default 8) ke primitive
   * positioning, tanpa styling surface.
   *
   * Di bits-ui, positioning props hidup di `Popover.Content`, jadi
   * Positioner merender primitive itu langsung; surface popup
   * (`Popover.Popup`) dan scroll container (`Popover.Viewport`) disusun
   * sebagai children.
   */
  let {
    children,
    class: klass = '',
    side = KUMO_POPOVER_DEFAULT_VARIANTS.side,
    sideOffset = 8,
    align = 'center',
    alignOffset = 0,
    strategy = 'absolute',
    anchor = undefined,
    customAnchor = undefined,
    ...rest
  } = $props();

  const classes = $derived(cn(klass));
</script>

<BitsPopover.Content
  {side}
  {sideOffset}
  {align}
  {alignOffset}
  strategy={strategy}
  {anchor}
  {customAnchor}
  class={classes}
  {...rest}
>
  {@render children?.()}
</BitsPopover.Content>
