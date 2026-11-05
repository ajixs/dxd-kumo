<script>
  import { Popover as BitsPopover } from 'bits-ui';

  /**
   * `Popover.Portal` renders the children into `document.body` (or
   * `container` when given) so neither `overflow: hidden` nor a `z-index`
   * ec from the nearest ancestor can clip it.
   *
   * @example
   * ```svelte
   * <Popover.Portal container={myRef}>
   *   <Popover.Positioner>
   *     <div>…</div>
   *   </Popover.Positioner>
   * </Popover.Portal>
   * ```
   */
  let {
    container = undefined,
    children,
    ...rest
  } = $props();
</script>

<BitsPopover.Portal to={container ?? undefined} {...rest}>
  {@render children?.()}
</BitsPopover.Portal>
