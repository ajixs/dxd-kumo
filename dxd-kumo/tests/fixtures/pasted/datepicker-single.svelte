<script>
  import { DatePicker } from '@dxd/kumo';

  let date = $state(undefined);
</script>

<DatePicker
  mode="single"
  bind:selected={date}
/>
