<script>
  import { cn } from '../../utils/cn.js';

  let {
    children,
    class: klass = '',
    ...rest
  } = $props();

  const classes = $derived(cn('m-0 text-base leading-6 font-medium', klass));
</script>

<h2
  {...rest}
  class={classes}
  data-kumo-component="Popover"
  data-kumo-part="title"
>
  {@render children?.()}
</h2>
