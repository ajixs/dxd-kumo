<script>
  import { Switch } from '../../src/lib/custom/switch-compound.js';

  let email = $state(false);
  let sms = $state(false);
  let push = $state(false);
</script>

<Switch.Group legend="Notification settings" error="Enable at least one channel">
  <Switch.Item label="Email notifications" bind:checked={email} />
  <Switch.Item label="SMS notifications" bind:checked={sms} />
  <Switch.Item label="Push notifications" bind:checked={push} />
</Switch.Group>
