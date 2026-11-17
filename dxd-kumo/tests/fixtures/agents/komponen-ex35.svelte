<script>
  import { Field, Input } from '@dxd/kumo';
</script>

<Field
  label="Email"
  error={{ message: 'Email wajib diisi', match: 'valueMissing' }}
>
  <Input required placeholder="you@example.com" />
</Field>
