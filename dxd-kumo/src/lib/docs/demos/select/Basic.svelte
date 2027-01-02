<script>
  import { Select } from '@dxd/kumo';

  let value = $state('apple');
</script>

<div class="w-full max-w-xs">
  <Select
    label="Favorite Fruit"
    class="w-full"
    value={value}
    onValueChange={(v) => (value = v ?? 'apple')}
    items={{ apple: 'Apple', banana: 'Banana', cherry: 'Cherry' }}
  />
</div>
