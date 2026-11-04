<script>
  import { Collapsible } from 'bits-ui';
  import { cn } from '../../utils/cn.js';

  let {
    children,
    class: klass = '',
    disabled = false,
    open = false,
    onOpenChange,
    defaultOpen = false,
    ...rest
  } = $props();
</script>

<Collapsible.Root
  data-kumo-component="Collapsible"
  {disabled}
  {open}
  {onOpenChange}
  {defaultOpen}
  class={klass}
  {...rest}
>
  {@render children?.()}
</Collapsible.Root>
