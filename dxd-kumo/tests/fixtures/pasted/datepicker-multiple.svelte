<script>
  import { DatePicker } from '@dxd/kumo';

  let dates = $state(undefined);
</script>

<div class="flex max-w-full flex-col gap-4 overflow-x-auto">
  <DatePicker class="p-3" mode="multiple" bind:selected={dates} max={5} />
  <p class="text-sm text-kumo-subtle">{dates?.length ?? 0} date(s)</p>
</div>
