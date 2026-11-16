<script>
  import { Checkbox } from '@dxd/kumo';

  let preferences = $state(['email']);
</script>

<Checkbox.Group bind:value={preferences}>
  <Checkbox.Legend class="sr-only">Notification preferences</Checkbox.Legend>
  <Checkbox.Item value="email" label="Email notifications" />
</Checkbox.Group>
