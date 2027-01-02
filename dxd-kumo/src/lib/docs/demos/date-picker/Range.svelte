<script>
  import { DatePicker } from '@dxd/kumo';

  let range = $state(undefined);

  const toLocale = (d) => (d ? d.toLocaleDateString() : 'None');
</script>

<div class="flex flex-col gap-4 self-stretch overflow-x-auto">
  <DatePicker class="p-3" mode="range" bind:selected={range} numberOfMonths={2} />
  <p class="text-sm text-kumo-subtle">
    Range: {range?.from ? `${toLocale(range.from)} - ${range.to ? toLocale(range.to) : '...'}` : 'None'}
  </p>
</div>
