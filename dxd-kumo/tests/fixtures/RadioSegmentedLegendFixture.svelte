<script>
  import { Radio } from '@dxd/kumo';
</script>

<Radio.Group appearance="segmented" defaultValue="automatic">
  <Radio.Legend class="text-sm font-normal text-kumo-subtle">Configuration mode</Radio.Legend>
  <Radio.Item label="Automatic" value="automatic" />
  <Radio.Item label="Manual" value="manual" />
</Radio.Group>
