<script>
  import { cn } from '../../utils/cn.js';

  let {
    children,
    class: klass = '',
    ...rest
  } = $props();
</script>

<button
  data-kumo-component="Collapsible"
  data-kumo-part="trigger"
  class={cn(
    'm-0 border-none bg-transparent p-0 shadow-none cursor-pointer flex items-center gap-1 text-base font-medium text-kumo-default select-none',
    klass
  )}
  {...rest}
>
  {@render children?.()}
</button>
