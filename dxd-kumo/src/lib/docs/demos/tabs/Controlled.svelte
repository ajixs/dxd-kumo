<script>
  import { Tabs } from '@dxd/kumo';

  let activeTab = $state('tab1');

  const tabs3 = [
    { value: 'tab1', label: 'Tab 1' },
    { value: 'tab2', label: 'Tab 2' },
    { value: 'tab3', label: 'Tab 3' },
  ];
</script>

<div class="space-y-4">
  <Tabs tabs={tabs3} bind:value={activeTab} />
  <p class="text-sm text-kumo-subtle">
    Active tab: <code class="text-sm">{activeTab}</code>
  </p>
</div>
