<script>
  import { Select } from '@dxd/kumo';

  const regions = [
    { value: 'us-east', label: 'US East' },
    { value: 'us-west', label: 'US West' },
    { value: 'eu-west', label: 'EU West', disabled: true },
    { value: 'ap-south', label: 'AP South', disabled: true },
  ];

  let value = $state(null);
</script>

<div class="grid gap-5">
  <Select
    label="Deployment Region"
    placeholder="Choose a region..."
    class="w-full max-w-[250px]"
    value={value}
    onValueChange={(v) => (value = v)}
    isItemEqualToValue={(item, val) => item.value === val.value}
  >
    {#each regions as region (region.value)}
      <Select.Option value={region} disabled={region.disabled}>
        {region.label}
      </Select.Option>
    {/each}
  </Select>
</div>
