<script>
  import { Radio } from '@dxd/kumo';

  let value = $state('md');
</script>

<Radio.Group
  legend="Size"
  orientation="horizontal"
  value={value}
  onValueChange={(v) => (value = v)}
>
  <Radio.Item label="Small" value="sm" />
  <Radio.Item label="Medium" value="md" />
  <Radio.Item label="Large" value="lg" />
</Radio.Group>
