<script>
  import { Radio } from '@dxd/kumo';
</script>

<Radio.Group legend="Choose a plan" appearance="card" defaultValue="free">
  <Radio.Item
    label="Free"
    description="For personal or hobby projects that aren't business-critical."
    value="free"
  />
  <Radio.Item
    label="Pro"
    description="For professional websites that aren't business-critical."
    value="pro"
  />
</Radio.Group>
