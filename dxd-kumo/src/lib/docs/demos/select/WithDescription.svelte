<script>
  import { Select } from '@dxd/kumo';

  let value = $state(null);
</script>

<div class="grid gap-5">
  <Select
    label="Issue Type"
    description="Choose the category that best describes your issue"
    class="w-full max-w-[280px]"
    value={value}
    onValueChange={(v) => (value = v)}
    items={{ bug: 'Bug', documentation: 'Documentation', feature: 'Feature' }}
  />
</div>
