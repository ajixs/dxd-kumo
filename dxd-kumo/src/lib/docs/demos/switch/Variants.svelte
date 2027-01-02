<script>
  import { Switch } from '@dxd/kumo';

  let defOff = $state(false);
  let defOn = $state(true);
  let neuOff = $state(false);
  let neuOn = $state(true);
</script>

<div class="grid grid-cols-2 gap-x-8 gap-y-4">
  <Switch label="Default off" bind:checked={defOff} />
  <Switch label="Default on" bind:checked={defOn} />
  <Switch label="Neutral off" variant="neutral" bind:checked={neuOff} />
  <Switch label="Neutral on" variant="neutral" bind:checked={neuOn} />
</div>
