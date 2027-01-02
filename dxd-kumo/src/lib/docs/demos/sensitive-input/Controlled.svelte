<script>
  import { SensitiveInput, Button } from '@dxd/kumo';

  let value = $state('my-secret-value');
</script>

<div class="flex w-80 flex-col gap-4">
  <SensitiveInput
    label="Controlled Secret"
    value={value}
    onValueChange={(v) => (value = v)}
  />
  <div class="text-sm text-kumo-subtle">
    Current value: <code>{value}</code>
  </div>
  <div class="flex gap-2">
    <Button
      variant="primary"
      size="sm"
      onclick={() => (value = 'new-secret-' + Date.now())}
    >
      Change value
    </Button>
    <Button variant="secondary" size="sm" onclick={() => (value = '')}>
      Clear
    </Button>
  </div>
</div>
