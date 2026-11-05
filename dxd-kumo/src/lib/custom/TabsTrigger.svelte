<script>
  import { Tabs as BitsTabs } from 'bits-ui';

  let {
    children,
    value,
    disabled = false,
    ...rest
  } = $props();
</script>

<BitsTabs.Trigger {value} {disabled} data-kumo-component="Tabs" data-kumo-part="tab" {...rest}>
  {@render children?.()}
</BitsTabs.Trigger>
