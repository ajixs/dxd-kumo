<script>
  import { Radio } from '@dxd/kumo';

  let value = $state('email');
</script>

<Radio.Group legend="Notification preference" value={value} onValueChange={(v) => (value = v)}>
  <Radio.Item label="Email" value="email" />
  <Radio.Item label="SMS" value="sms" />
  <Radio.Item label="Push notification" value="push" />
</Radio.Group>
