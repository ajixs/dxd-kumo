<script>
  import { Select } from '@dxd/kumo';
</script>

<div class="grid gap-5">
  <Select
    label="Issue Type"
    error="Please select an issue type"
    class="w-full max-w-[280px]"
    value={null}
    items={{ bug: 'Bug', documentation: 'Documentation', feature: 'Feature' }}
  />
</div>
