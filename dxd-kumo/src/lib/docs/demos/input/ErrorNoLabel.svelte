<script>
  import { Input } from '@dxd/kumo';
</script>

<Input
  aria-label="Hostname"
  placeholder="example.com"
  value="not a host"
  error="Please enter a valid hostname"
/>
<Input
  aria-label="Path"
  placeholder="/api/v1/users"
  value="missing-slash"
  error={ { message: "Path must start with /", match: true }}
/>
