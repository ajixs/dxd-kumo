<script>
  import { Tabs as BitsTabs } from 'bits-ui';
  import { cn } from '../../utils/cn.js';

  let {
    children,
    class: klass = '',
    listClassName = undefined,
    activateOnFocus = undefined,
    ...rest
  } = $props();
</script>

<BitsTabs.List
  class={klass}
  activateOnFocus={activateOnFocus}
  data-kumo-component="Tabs"
  data-kumo-part="list"
  {...rest}
>
  {@render children?.()}
</BitsTabs.List>
