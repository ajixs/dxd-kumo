<script>
  import { Checkbox } from '@dxd/kumo';

  let checked = $state(false);
</script>

<Checkbox label="Remember me" controlFirst={false} bind:checked={checked} />
