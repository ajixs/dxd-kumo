<script>
  import { Input } from '@dxd/kumo';
</script>

<Input
  label="Password"
  type="password"
  value="short"
  error={{ message: "Password must be at least 8 characters", match: "tooShort" }}
  minlength={8}
  placeholder="••••••••"
/>
