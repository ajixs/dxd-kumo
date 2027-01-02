<script>
  import { Radio } from '@dxd/kumo';

  let pageSize = $state(10);
  let theme = $state('system');
</script>

<div class="grid grid-cols-2 gap-6">
  <Radio.Group legend="Items per page" value={pageSize} onValueChange={(v) => (pageSize = v)}>
    <Radio.Item label="10" value={10} />
    <Radio.Item label="25" value={25} />
    <Radio.Item label="50" value={50} />
  </Radio.Group>
  <Radio.Group legend="Theme" value={theme} onValueChange={(v) => (theme = v)}>
    <Radio.Item label="Light" value="light" />
    <Radio.Item label="Dark" value="dark" />
    <Radio.Item label="System" value="system" />
  </Radio.Group>
</div>
