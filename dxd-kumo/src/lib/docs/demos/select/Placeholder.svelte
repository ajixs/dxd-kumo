<script>
  import { Select } from '@dxd/kumo';

  let value = $state(null);
</script>

<div class="grid gap-5">
  <Select
    label="Category"
    placeholder="Choose a category..."
    class="w-full max-w-[200px]"
    value={value}
    onValueChange={(v) => (value = v)}
    items={{ bug: 'Bug', documentation: 'Documentation', feature: 'Feature' }}
  />
</div>
