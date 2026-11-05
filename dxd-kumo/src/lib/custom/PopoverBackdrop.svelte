<script>
  import { Popover as BitsPopover } from 'bits-ui';

  /**
   * The backdrop (base-ui: `Popover.Backdrop`) sits behind the popup.
   * bits-ui calls it `Popover.Overlay`.
   *
   * @example
   * ```svelte
   * <Popover.Root>
   *   <Popover.Trigger>Open</Popover.Trigger>
   *   <Popover.Backdrop data-state="open" />
   * </Popover.Root>
   * ```
   */
  let { children, class: klass = '', ...rest } = $props();
</script>

<BitsPopover.Overlay
  class={klass}
  data-kumo-component="Popover"
  data-kumo-part="backdrop"
  {...rest}
>
  {@render children?.()}
</BitsPopover.Overlay>
