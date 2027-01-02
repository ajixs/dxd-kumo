<script>
  import { DatePicker } from '@dxd/kumo';

  let date = $state(undefined);
</script>

<DatePicker
  class="p-3"
  mode="single"
  bind:selected={date}
  captionLayout="dropdown"
  startMonth={new Date(2020, 0)}
  endMonth={new Date(2030, 11)}
/>
