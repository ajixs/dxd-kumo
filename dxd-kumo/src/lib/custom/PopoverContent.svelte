<script>
  import { Popover as BitsPopover } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import PopoverArrow from './PopoverArrow.svelte';
  import { popoverContentVariants } from './popover-variants.js';

  let {
    children,
    class: klass = '',
    side = 'bottom',
    align = 'center',
    sideOffset = 8,
    alignOffset = 0,
    strategy = 'absolute',
    anchor = undefined,
    customAnchor = undefined,
    container = undefined,
    ...rest
  } = $props();

  // Base UI's deprecated `Popover.Content` combines Portal + Positioner +
  // Popup + Arrow into a single component. New code composes the parts, but
  // `side`/`align`/`sideOffset`/`alignOffset`/`strategy` remain here.
  // Upstream `PopoverContent` memakai animasi opacity-only
  // ('transition-opacity duration-150'), beda dengan `Popover.Popup`.
  const classes = $derived(
    cn(popoverContentVariants({ side, align, sideOffset, alignOffset }), klass),
  );
</script>

<BitsPopover.Portal to={container}>
  <BitsPopover.Content
    {side}
    {align}
    {sideOffset}
    {alignOffset}
    strategy={strategy}
    {anchor}
    {customAnchor}
    class={classes}
    {...rest}
  >
    <PopoverArrow />
    {@render children?.()}
  </BitsPopover.Content>
</BitsPopover.Portal>
