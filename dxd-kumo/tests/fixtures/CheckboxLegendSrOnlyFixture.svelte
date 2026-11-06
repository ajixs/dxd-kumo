<script>
  import Checkbox from '../../src/lib/custom/checkbox-compound.js';
  let value = $state(['email']);
</script>

<Checkbox.Group bind:value>
  <Checkbox.Legend class="sr-only">Notification preferences</Checkbox.Legend>
  <Checkbox.Item value="email" label="Email notifications" />
  <Checkbox.Item value="sms" label="SMS notifications" />
  <Checkbox.Item value="push" label="Push notifications" />
</Checkbox.Group>
