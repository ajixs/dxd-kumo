<script>
  import { Radio } from '@dxd/kumo';

  let duration = $state('1');
</script>

<Radio.Group
  appearance="segmented"
  legend="Duration preset"
  value={duration}
  onValueChange={(v) => (duration = v)}
>
  <Radio.Item label="1h" value="1" />
  <Radio.Item label="12h" value="12" />
  <Radio.Item label="24h" value="24" />
</Radio.Group>
