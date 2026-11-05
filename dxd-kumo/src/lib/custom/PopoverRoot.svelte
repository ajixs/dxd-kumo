<script>
  import { Popover as BitsPopover } from 'bits-ui';

  let {
    children,
    open = $bindable(false),
    onOpenChange = undefined,
    onOpenChangeComplete = undefined,
    ...rest
  } = $props();
</script>

<BitsPopover.Root bind:open {onOpenChange} onOpenChangeComplete={onOpenChangeComplete} data-kumo-component="Popover" {...rest}>
  {@render children?.()}
</BitsPopover.Root>
