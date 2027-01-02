<script>
  import { Select } from '@dxd/kumo';

  let value = $state('apple');
</script>

<div class="grid gap-5">
  <Select
    aria-label="Select a fruit"
    class="w-full max-w-[200px]"
    value={value}
    onValueChange={(v) => (value = v ?? 'apple')}
    items={{ apple: 'Apple', banana: 'Banana', cherry: 'Cherry' }}
  />
</div>
