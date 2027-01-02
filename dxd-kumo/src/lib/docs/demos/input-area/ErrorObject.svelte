<script>
  import { InputArea } from '@dxd/kumo';
</script>

<InputArea
  label="Summary"
  required
  error={{ message: 'A summary is required', match: 'valueMissing' }}
/>
