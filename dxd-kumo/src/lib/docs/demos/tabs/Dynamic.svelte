<script>
  import { Button, Tabs } from '@dxd/kumo';

  let showExtraTabs = $state(true);

  const productionLikeTabs = [
    { value: 'overview', label: 'Overview' },
    { value: 'metrics', label: 'Metrics' },
    { value: 'deployments', label: 'Deployments' },
    { value: 'observability', label: 'Observability' },
    { value: 'domains', label: 'Domains' },
    { value: 'access', label: 'Access' },
    { value: 'settings', label: 'Settings' },
  ];

  const productionLikeExtraTabs = [
    { value: 'analytics', label: 'Analytics' },
    { value: 'logs', label: 'Logs' },
    { value: 'security', label: 'Security' },
  ];

  const dynamicTabs = $derived(
    showExtraTabs ? [...productionLikeTabs, ...productionLikeExtraTabs] : productionLikeTabs
  );
</script>

<div class="space-y-3">
  <div class="w-full max-w-[588px]">
    <Tabs tabs={dynamicTabs} selectedValue="settings" />
  </div>
  <div class="flex items-center gap-3 text-sm text-kumo-subtle">
    <Button
      variant="outline"
      size="sm"
      onclick={() => (showExtraTabs = !showExtraTabs)}
    >
      Toggle extra tabs
    </Button>
    <span>{showExtraTabs ? '10 tabs' : '7 tabs'}</span>
  </div>
</div>
