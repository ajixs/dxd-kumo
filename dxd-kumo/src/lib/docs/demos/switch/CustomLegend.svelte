<script>
  import { Switch } from '@dxd/kumo';

  let emailOn = $state(false);
  let smsOn = $state(false);
  let pushOn = $state(false);
</script>

<Switch.Group>
  <Switch.Legend class="text-sm font-normal text-kumo-subtle">
    Notification settings
  </Switch.Legend>
  <Switch.Item label="Email notifications" bind:checked={emailOn} />
  <Switch.Item label="SMS notifications" bind:checked={smsOn} />
  <Switch.Item label="Push notifications" bind:checked={pushOn} />
</Switch.Group>
