<script>
  // Minimal host for the Select audit.
  import { Select } from '../../src/lib/custom/index.js';

  let { onValueChange = () => {} } = $props();

  const fruits = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
    { value: 'cherry', label: 'Cherry', disabled: true },
  ];

  let value = $state('apple');
</script>

<Select
  label="Fruit"
  items={fruits}
  bind:value
  onValueChange={(v) => onValueChange(v)}
/>
