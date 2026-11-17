<script>
  import { Select } from '@dxd/kumo';

  const foods = [
    { value: 'apple', label: 'Apple' },
    { value: 'carrot', label: 'Carrot' },
  ];

  let value = $state('apple');
</script>

<Select label="Food" items={foods} bind:value>
  <Select.Group>
    <Select.GroupLabel>Fruits</Select.GroupLabel>
    <Select.Option value="apple">Apple</Select.Option>
    <Select.Option value="banana">Banana</Select.Option>
  </Select.Group>
  <Select.Separator />
  <Select.Group>
    <Select.GroupLabel>Vegetables</Select.GroupLabel>
    <Select.Option value="carrot">Carrot</Select.Option>
  </Select.Group>
</Select>
