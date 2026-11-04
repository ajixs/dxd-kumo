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
  data-kumo-part="default-panel"
  class={cn(
    'h-[var(--collapsible-panel-height)] overflow-hidden transition-[height,opacity] duration-100 ease-out data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 [&[hidden]:not([hidden="until-found"])]:hidden',
    klass
  )}
  {...rest}
>
  <div class="my-2 space-y-4 border-l-2 border-kumo-fill py-1 pr-1 pl-4">
    {@render children?.()}
  </div>
</div>
