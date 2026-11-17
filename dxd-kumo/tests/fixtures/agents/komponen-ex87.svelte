<script>
  import { Radio } from '@dxd/kumo';

  let plan = $state('pro');
</script>

<Radio.Group legend="Choose a plan" value={plan} onValueChange={(v) => (plan = v)}>
  <Radio.Item label="Free" value="free" />
  <Radio.Item label="Pro" value="pro" />
</Radio.Group>
