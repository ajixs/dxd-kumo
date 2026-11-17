<script>
  // Host for the Tabs audit: three tabs plus a controlled read-out.
  import { Tabs } from '../../src/lib/custom/index.js';

  const tabs3 = [
    { value: 'tab1', label: 'Tab 1' },
    { value: 'tab2', label: 'Tab 2' },
    { value: 'tab3', label: 'Tab 3' },
  ];

  let active = $state('tab1');
</script>

<Tabs tabs={tabs3} bind:value={active} />
<p>Active tab: {active}</p>
