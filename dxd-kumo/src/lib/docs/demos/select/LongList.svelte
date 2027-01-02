<script>
  import { Select } from '@dxd/kumo';

  const longListItems = Array.from({ length: 50 }, (_, i) => ({
    value: `item-${i + 1}`,
    label: `Option ${i + 1}`,
  }));

  let value = $state(null);
</script>

<div class="grid gap-5">
  <Select
    label="Long List Select"
    description="Tests scrolling behavior with many options"
    placeholder="Choose an option..."
    class="w-full max-w-[220px]"
    value={value}
    onValueChange={(v) => (value = v)}
    isItemEqualToValue={(item, val) => item.value === val.value}
  >
    {#each longListItems as item (item.value)}
      <Select.Option value={item}>{item.label}</Select.Option>
    {/each}
  </Select>
</div>
