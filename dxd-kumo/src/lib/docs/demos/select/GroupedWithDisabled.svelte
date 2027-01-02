<script>
  import { Select } from '@dxd/kumo';

  const serverRegions = {
    available: [
      { value: 'us-east-1', label: 'US East (N. Virginia)' },
      { value: 'us-west-2', label: 'US West (Oregon)' },
      { value: 'eu-west-1', label: 'EU West (Ireland)' },
    ],
    unavailable: [
      { value: 'ap-south-1', label: 'AP South (Mumbai)' },
      { value: 'sa-east-1', label: 'SA East (São Paulo)' },
    ],
  };

  let value = $state(null);
</script>

<div class="grid gap-5">
  <Select
    label="Server Region"
    placeholder="Select a region..."
    class="w-full max-w-[260px]"
    value={value}
    onValueChange={(v) => (value = v)}
    isItemEqualToValue={(item, val) => item.value === val.value}
  >
    <Select.Group>
      <Select.GroupLabel>Available</Select.GroupLabel>
      {#each serverRegions.available as region (region.value)}
        <Select.Option value={region}>{region.label}</Select.Option>
      {/each}
    </Select.Group>
    <Select.Separator />
    <Select.Group>
      <Select.GroupLabel>Unavailable</Select.GroupLabel>
      {#each serverRegions.unavailable as region (region.value)}
        <Select.Option value={region} disabled>{region.label}</Select.Option>
      {/each}
    </Select.Group>
  </Select>
</div>
