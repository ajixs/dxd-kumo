<script>
  import { Radio } from '@dxd/kumo';
</script>

<Radio.Group defaultValue="all">
  <Radio.Legend class="sr-only">Paths</Radio.Legend>
  <Radio.Item label="Allow all paths" value="all" />
  <Radio.Item label="Restrict to specific paths" value="specific" />
</Radio.Group>
