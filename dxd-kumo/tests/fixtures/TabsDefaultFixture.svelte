<script>
  import { Tabs } from '@dxd/kumo';

  const tabs = [
    { value: 'tab1', label: 'Tab 1' },
    { value: 'tab2', label: 'Tab 2' },
    { value: 'tab3', label: 'Tab 3' },
  ];
</script>

<Tabs {tabs} selectedValue="tab1" />
