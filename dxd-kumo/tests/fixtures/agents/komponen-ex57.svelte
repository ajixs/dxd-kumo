<script>
  import { Tabs } from '@dxd/kumo';

  const tabs = [
    { value: 'overview', label: 'Overview' },
    { value: 'settings', label: 'Settings' },
  ];

  let active = $state('overview');
</script>

<Tabs {tabs} bind:value={active} />
