<script>
  import { ChartLegend, ChartPalette } from '@dxd/kumo';

  // Theme state: point this at your own dark-mode source.
  let { isDarkMode = false } = $props();

  const legendItems = $derived([
    { name: 'Requests', color: ChartPalette.semantic('Neutral', isDarkMode), value: '1,234', unit: 'req/s' },
    { name: 'Storage', color: ChartPalette.semantic('Attention', isDarkMode), value: '56', unit: 'GB' },
    { name: 'Warnings', color: ChartPalette.semantic('Warning', isDarkMode), value: '128' },
  ]);
</script>

<div class="space-y-4">
  <h3 class="text-sm font-medium">Active State</h3>
  <div class="flex flex-wrap gap-4 divide-x divide-kumo-hairline">
    {#each legendItems as item (item.name)}
    <ChartLegend variant="large" name={item.name} color={item.color} value={item.value} unit={item.unit} />
    {/each}
  </div>

  <h3 class="mt-12 text-sm font-medium">Inactive State</h3>
  <div class="flex flex-wrap gap-4 divide-x divide-kumo-hairline">
    {#each legendItems as item (item.name)}
    <ChartLegend variant="large" name={item.name} color={item.color} value={item.value} unit={item.unit} inactive />
    {/each}
  </div>

  <h3 class="mt-12 text-sm font-medium">Loading state</h3>
  <div class="flex flex-wrap gap-4 divide-x divide-kumo-hairline">
    <ChartLegend variant="large" loading />
  </div>
</div>
