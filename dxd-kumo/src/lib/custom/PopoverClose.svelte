<script>
  import { Popover as BitsPopover } from 'bits-ui';
  import { cn } from '../../utils/cn.js';

  let {
    children,
    render = undefined,
    asChild = false,
    class: klass = '',
    ...rest
  } = $props();

  const classes = $derived(cn('inline-flex items-center justify-center', klass));
</script>

<BitsPopover.Close
  class={classes}
  type="button"
  data-kumo-component="Popover"
  data-kumo-part="close"
  {...rest}
>
  {#if render}
    {@render render()}
  {:else}
    {@render children?.()}
  {/if}
</BitsPopover.Close>
