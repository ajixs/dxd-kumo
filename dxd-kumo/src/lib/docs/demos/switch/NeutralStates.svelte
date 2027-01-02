<script>
  import { Switch } from '@dxd/kumo';

  let neutralOff = $state(false);
  let neutralOnState = $state(true);
</script>

<div class="flex flex-col gap-4">
  <Switch label="Neutral off" variant="neutral" bind:checked={neutralOff} />
  <Switch label="Neutral on" variant="neutral" bind:checked={neutralOnState} />
  <Switch label="Neutral disabled" variant="neutral" checked={false} disabled />
</div>
