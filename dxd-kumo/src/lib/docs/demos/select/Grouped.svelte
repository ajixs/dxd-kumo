<script>
  import { Select } from '@dxd/kumo';

  const foods = {
    fruits: [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana' },
      { value: 'cherry', label: 'Cherry' },
    ],
    vegetables: [
      { value: 'carrot', label: 'Carrot' },
      { value: 'broccoli', label: 'Broccoli' },
      { value: 'spinach', label: 'Spinach' },
    ],
  };

  let value = $state(null);
</script>

<div class="grid gap-5">
  <Select
    label="Food"
    placeholder="Pick a food..."
    class="w-full max-w-[220px]"
    value={value}
    onValueChange={(v) => (value = v)}
    isItemEqualToValue={(item, val) => item.value === val.value}
  >
    <Select.Group>
      <Select.GroupLabel>Fruits</Select.GroupLabel>
      {#each foods.fruits as food (food.value)}
        <Select.Option value={food}>{food.label}</Select.Option>
      {/each}
    </Select.Group>
    <Select.Separator />
    <Select.Group>
      <Select.GroupLabel>Vegetables</Select.GroupLabel>
      {#each foods.vegetables as food (food.value)}
        <Select.Option value={food}>{food.label}</Select.Option>
      {/each}
    </Select.Group>
  </Select>
</div>
