<script>
  import { Checkbox } from '@dxd/kumo';
</script>

<Checkbox.Group
  legend="Required preferences"
  error="Please select at least one notification method"
  value={[]}
>
  <Checkbox.Item value="email" label="Email" variant="error" />
  <Checkbox.Item value="sms" label="SMS" variant="error" />
</Checkbox.Group>
