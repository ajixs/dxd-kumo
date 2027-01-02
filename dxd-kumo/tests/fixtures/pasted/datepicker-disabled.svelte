<script>
  import { DatePicker } from '@dxd/kumo';

  const today = new Date();
  const unavailableDates = [
    new Date(today.getFullYear(), today.getMonth(), 5),
    new Date(today.getFullYear(), today.getMonth(), 12),
    new Date(today.getFullYear(), today.getMonth(), 18),
    new Date(today.getFullYear(), today.getMonth(), 25),
  ];

  let dates = $state(undefined);
</script>

<DatePicker
  class="p-3"
  mode="multiple"
  bind:selected={dates}
  max={5}
  disabled={unavailableDates}
  fixedWeeks
>
  {#snippet footer()}
    <p class="w-full pt-2 text-xs text-kumo-subtle">
      {dates?.length ?? 0}/5 days selected. Grayed dates are unavailable.
    </p>
  {/snippet}
</DatePicker>
