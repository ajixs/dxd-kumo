<script>
  import { cn } from '../../utils/cn.js';

  let {
    children,
    class: klass = '',
    ...rest
  } = $props();

  const classes = $derived(cn('m-0 text-base leading-6 text-kumo-subtle', klass));
</script>

<p
  {...rest}
  class={classes}
  data-kumo-component="Popover"
  data-kumo-part="description"
>
  {@render children?.()}
</p>
