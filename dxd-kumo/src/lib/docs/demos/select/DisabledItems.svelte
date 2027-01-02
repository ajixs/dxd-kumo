<script>
  import { Select } from '@dxd/kumo';

  let value = $state('free');
</script>

<div class="grid gap-5">
  <Select
    label="Plan"
    class="w-full max-w-[200px]"
    value={value}
    onValueChange={(v) => (value = v)}
    items={{
      free: 'Free',
      pro: 'Pro',
      business: { label: 'Business', disabled: true },
      enterprise: { label: 'Enterprise', disabled: true },
    }}
  />
</div>
