<script>
  import { DropdownMenu as BitsMenu } from 'bits-ui';

  let {
    children,
    open = $bindable(false),
    onOpenChange = undefined,
    ...rest
  } = $props();
</script>

<BitsMenu.Root bind:open {onOpenChange} {...rest}>
  {@render children?.()}
</BitsMenu.Root>
