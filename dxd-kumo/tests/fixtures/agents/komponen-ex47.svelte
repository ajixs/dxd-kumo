<script>
  import { Radio } from '@dxd/kumo';

  let prefs = $state('email');
</script>

<Radio.Group value={prefs} onValueChange={(v) => (prefs = v)}>
  <Radio.Legend class="sr-only">Notification preference</Radio.Legend>
  <Radio.Item label="Email" value="email" />
  <Radio.Item label="SMS" value="sms" />
</Radio.Group>
