<script>
  import { Select } from '@dxd/kumo';

  let value = $state(['Name', 'Location', 'Size']);
</script>

<div class="grid gap-5">
  <Select
    label="Visible Columns"
    class="w-full max-w-[250px]"
    multiple
    renderValue={(value) => {
      if (value.length > 3) {
        return value.slice(0, 2).join(', ') + ` and ${value.length - 2} more`;
      }
      return value.join(', ');
    }}
    value={value}
    onValueChange={(v) => (value = v)}
  >
    <Select.Option value="Name">Name</Select.Option>
    <Select.Option value="Location">Location</Select.Option>
    <Select.Option value="Size">Size</Select.Option>
    <Select.Option value="Read">Read</Select.Option>
    <Select.Option value="Write">Write</Select.Option>
    <Select.Option value="CreatedAt">Created At</Select.Option>
  </Select>
</div>
