<script>
  import { DatePicker } from '@dxd/kumo';

  let dates = $state(undefined);
</script>

<DatePicker
  mode="multiple"
  bind:selected={dates}
  max={5}
/>
