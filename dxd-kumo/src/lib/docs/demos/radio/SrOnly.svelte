<script>
  import { Radio } from '@dxd/kumo';

  let value = $state('all');
</script>

<Radio.Group value={value} onValueChange={(v) => (value = v)}>
  <Radio.Legend class="sr-only">Paths</Radio.Legend>
  <Radio.Item label="Allow all paths" value="all" />
  <Radio.Item label="Restrict to specific paths" value="specific" />
</Radio.Group>
