<script>
  import { DatePicker } from '@dxd/kumo';

  let range = $state(undefined);
</script>

<DatePicker
  mode="range"
  bind:selected={range}
  numberOfMonths={2}
/>
