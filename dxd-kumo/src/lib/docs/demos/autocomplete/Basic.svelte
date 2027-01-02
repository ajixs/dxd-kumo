<script>
  import { Autocomplete } from '@dxd/kumo';

  const fruits = [
    'Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry', 'Blueberry', 'Cantaloupe', 'Cherry', 'Coconut',
    'Cranberry', 'Date', 'Dragon Fruit', 'Fig', 'Grape', 'Grapefruit', 'Guava', 'Honeydew', 'Kiwi', 'Lemon',
    'Lime', 'Lychee', 'Mango', 'Nectarine', 'Orange', 'Papaya', 'Passion Fruit', 'Peach', 'Pear', 'Pineapple',
    'Plum', 'Raspberry', 'Strawberry', 'Watermelon',
  ];
</script>

<Autocomplete items={fruits}>
  <Autocomplete.InputGroup aria-label="Search fruits" placeholder="Search fruits…" />
  <Autocomplete.Content>
    <Autocomplete.List />
  </Autocomplete.Content>
</Autocomplete>
