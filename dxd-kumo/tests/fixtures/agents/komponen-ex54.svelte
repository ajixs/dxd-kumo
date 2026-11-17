<script>
  import { Switch } from '@dxd/kumo';

  let aktif = $state(false);
</script>

<Switch label="Notifications" bind:checked={aktif} />
