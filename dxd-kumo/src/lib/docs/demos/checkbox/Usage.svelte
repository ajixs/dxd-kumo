<script>
  import { Checkbox } from '@dxd/kumo';

  let checked = $state(false);
</script>

<Checkbox label="Accept terms and conditions" bind:checked={checked} />
