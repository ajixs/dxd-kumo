<script>
  import { Combobox } from '@dxd/kumo';

  const fruits = [
    'Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry', 'Blueberry',
    'Cantaloupe', 'Cherry',
  ];

  let value = $state('Apple');
</script>

<div class="w-full max-w-xs">
  <Combobox items={fruits} bind:value>
    <Combobox.TriggerInput aria-label="Fruit" placeholder="Please select" />
    <Combobox.Content>
      <Combobox.Empty />
      <Combobox.List>
        {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
      </Combobox.List>
    </Combobox.Content>
  </Combobox>
</div>
