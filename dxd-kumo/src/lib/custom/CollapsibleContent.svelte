<script>
  import { cn } from '../../utils/cn.js';

  let {
    children,
    class: klass = '',
    ...rest
  } = $props();
</script>

<div
  data-kumo-component="Collapsible"
  data-kumo-part="panel"
  class={cn(
    'h-[var(--collapsible-panel-height)] overflow-hidden transition-[height,opacity] duration-100 ease-out data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 [&[hidden]:not([hidden="until-found"])]:hidden',
    klass
  )}
  {...rest}
>
  {@render children?.()}
</div>
