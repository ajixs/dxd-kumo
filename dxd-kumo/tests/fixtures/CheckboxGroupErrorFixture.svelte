<script>
  import Checkbox from '../../src/lib/custom/checkbox-compound.js';
</script>

<Checkbox.Group legend="Required preferences" error="Please select at least one notification method" defaultValue={[]}>
  <Checkbox.Item value="email" label="Email" variant="error" />
  <Checkbox.Item value="sms" label="SMS" variant="error" />
</Checkbox.Group>
