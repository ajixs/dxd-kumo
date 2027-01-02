<script>
  import { DatePicker } from '@dxd/kumo';

  let range = $state(undefined);
</script>

<div class="self-stretch overflow-x-auto">
  <DatePicker class="p-3" mode="range" bind:selected={range} min={3} max={7}>
    {#snippet footer()}
      <span class="text-xs text-kumo-subtle">Select 3-7 nights</span>
    {/snippet}
  </DatePicker>
</div>
