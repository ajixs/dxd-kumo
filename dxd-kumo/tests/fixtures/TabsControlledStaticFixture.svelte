<script>
  import { Tabs } from '@dxd/kumo';

  let {
    value = 'tab1',
    onValueChange = undefined,
  } = $props();

  // Parent deliberately REFUSES the update: `value` is a plain prop with no
  // binding and no state — the caller never writes the requested value back.
  const tabs = [
    { value: 'tab1', label: 'Tab 1' },
    { value: 'tab2', label: 'Tab 2' },
    { value: 'tab3', label: 'Tab 3' },
  ];
</script>

<Tabs {tabs} {value} {onValueChange} />
