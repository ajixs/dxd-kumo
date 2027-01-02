<script>
  import { TagInput } from '@dxd/kumo';
</script>

<div class="w-full max-w-md">
  <TagInput
    readOnly
    defaultValue={['billing', 'dns', 'workers']}
    label="Assigned teams"
    description="Managed by your organization's administrator."
  />
</div>
