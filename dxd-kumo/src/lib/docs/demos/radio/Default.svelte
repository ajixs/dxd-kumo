<script>
  import { Radio } from '@dxd/kumo';

  let value = $state('personal');
</script>

<Radio.Group legend="Account type" value={value} onValueChange={(v) => (value = v)}>
  <Radio.Item label="Personal" value="personal" />
  <Radio.Item label="Business" value="business" />
  <Radio.Item label="Enterprise" value="enterprise" />
</Radio.Group>
