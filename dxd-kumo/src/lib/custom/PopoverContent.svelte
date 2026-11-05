<script>
  import { Popover as BitsPopover } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import PopoverArrow from './PopoverArrow.svelte';
  import { popoverVariants } from './popover-variants.js';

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
  const classes = $derived(
    cn(popoverVariants({ side, align, sideOffset, alignOffset }), 'min-w-48', klass),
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
