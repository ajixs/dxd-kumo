<script>
  import { Checkbox } from '@dxd/kumo';

  let checked = $state(true);
</script>

<Checkbox label="I agree" bind:checked={checked} />
