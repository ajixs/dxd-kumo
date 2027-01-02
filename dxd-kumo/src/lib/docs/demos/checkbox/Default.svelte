<script>
  import { Checkbox } from '@dxd/kumo';

  let checked = $state(false);
</script>

<Checkbox label="Enable notifications" bind:checked={checked} />
