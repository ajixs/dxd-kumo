<script>
  import { Select } from '@dxd/kumo';

  const fruits = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
  ];

  let value = $state('apple');
</script>

<Select label="Fruit" items={fruits} bind:value />
