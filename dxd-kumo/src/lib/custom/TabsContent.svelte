<script>
  import { Tabs as BitsTabs } from 'bits-ui';

  let {
    children,
    value,
    tabindex = 0,
    ...rest
  } = $props();
</script>

<BitsTabs.Content {value} {tabindex} data-kumo-component="Tabs" data-kumo-part="content" {...rest}>
  {@render children?.()}
</BitsTabs.Content>
