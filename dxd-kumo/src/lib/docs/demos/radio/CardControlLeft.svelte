<script>
  import { Radio } from '@dxd/kumo';

  let value = $state('free');
</script>

<Radio.Group
  legend="Choose a plan"
  appearance="card"
  controlPosition="start"
  value={value}
  onValueChange={(v) => (value = v)}
>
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
