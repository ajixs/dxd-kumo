<script>
  import { Select } from '@dxd/kumo';

  let value = $state(null);
</script>

<div class="grid gap-5">
  <Select
    label="Priority"
    labelTooltip="Higher priority issues are addressed first"
    placeholder="Select priority"
    class="w-full max-w-[200px]"
    value={value}
    onValueChange={(v) => (value = v)}
    items={{ low: 'Low', medium: 'Medium', high: 'High', critical: 'Critical' }}
  />
</div>
