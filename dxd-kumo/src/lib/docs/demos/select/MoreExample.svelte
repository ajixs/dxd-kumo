<script>
  import { Select, Text } from '@dxd/kumo';

  const authors = [
    { id: 1, name: 'John Doe', title: 'Programmer' },
    { id: 2, name: 'Alice Smith', title: 'Software Engineer' },
    { id: 3, name: 'Michael Chan', title: 'UI/UX Designer' },
    { id: 4, name: 'Sok Dara', title: 'DevOps Engineer' },
    { id: 5, name: 'Emily Johnson', title: 'Product Manager' },
    { id: 6, name: 'Visal In', title: 'System Engineer' },
    { id: 7, name: 'Laura Kim', title: 'Technical Writer' },
  ];

  let value = $state(null);
</script>

<div class="grid gap-5">
  <Select
    label="Author"
    description="Select the primary author for this document"
    placeholder="Select an author"
    class="w-full max-w-[200px]"
    onValueChange={(v) => (value = v)}
    value={value}
    isItemEqualToValue={(item, value) => item?.id === value?.id}
    renderValue={(author) => author.name}
  >
    {#each authors as author (author.id)}
      <Select.Option value={author}>
        <div class="flex w-[300px] items-center justify-between gap-2">
          <Text>{author.name}</Text>
          <Text variant="secondary">{author.title}</Text>
        </div>
      </Select.Option>
    {/each}
  </Select>
</div>
