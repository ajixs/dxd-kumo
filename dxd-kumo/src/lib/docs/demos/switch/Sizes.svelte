<script>
  import { Switch } from '@dxd/kumo';

  let smOn = $state(true);
  let baseOn = $state(true);
  let lgOn = $state(true);
</script>

<div class="flex flex-col gap-4">
  <Switch label="Small" size="sm" bind:checked={smOn} />
  <Switch label="Base (default)" size="base" bind:checked={baseOn} />
  <Switch label="Large" size="lg" bind:checked={lgOn} />
</div>
