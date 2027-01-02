<script>
  import { DatePicker } from '@dxd/kumo';

  let date = $state(undefined);

  const toLocale = (d) => (d ? d.toLocaleDateString() : 'None');
</script>

<div class="flex max-w-full flex-col gap-4 overflow-x-auto">
  <DatePicker class="p-3" mode="single" bind:selected={date} />
  <p class="text-sm text-kumo-subtle">Selected: {toLocale(date)}</p>
</div>
