<script>
  import { Radio } from '@dxd/kumo';

  let size = $state(10);
</script>

<Radio.Group legend="Items per page" value={size} onValueChange={(v) => (size = v)}>
  <Radio.Item label="10" value={10} />
  <Radio.Item label="25" value={25} />
  <Radio.Item label="50" value={50} />
</Radio.Group>
