<script>
  import { Radio } from '@dxd/kumo';
</script>

<div class="flex flex-wrap gap-8">
  <Radio.Group legend="Disabled group" appearance="segmented" defaultValue="12" disabled>
    <Radio.Item label="1h" value="1" />
    <Radio.Item label="12h" value="12" />
    <Radio.Item label="24h" value="24" />
  </Radio.Group>
  <Radio.Group legend="Disabled item" appearance="segmented" defaultValue="1">
    <Radio.Item label="1h" value="1" />
    <Radio.Item label="12h" value="12" disabled />
    <Radio.Item label="24h" value="24" />
  </Radio.Group>
</div>
