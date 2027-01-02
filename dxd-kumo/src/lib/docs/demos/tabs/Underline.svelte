<script>
  import { Tabs } from '@dxd/kumo';

  const tabs3 = [
    { value: 'tab1', label: 'Tab 1' },
    { value: 'tab2', label: 'Tab 2' },
    { value: 'tab3', label: 'Tab 3' },
  ];
</script>

<Tabs variant="underline" tabs={tabs3} selectedValue="tab1" />
