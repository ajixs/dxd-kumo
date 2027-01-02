<script>
  import { Radio } from '@dxd/kumo';
</script>

<div class="w-48 max-w-full">
  <Radio.Group appearance="segmented" legend="Processing preference" defaultValue="automatic">
    <Radio.Item label="Automatic processing" value="automatic" />
    <Radio.Item label="Manual configuration" value="manual" />
  </Radio.Group>
</div>
