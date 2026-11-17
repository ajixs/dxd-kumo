<script>
  import { Combobox } from '@dxd/kumo';

  const fruits = ['Apple', 'Apricot', 'Banana', 'Blackberry'];

  let value = $state('');
</script>

<Combobox items={fruits} bind:value>
  <Combobox.TriggerInput placeholder="Pick a fruit" />
  <Combobox.Content>
    <Combobox.Empty />
    <Combobox.List>
      {#snippet children(item)}
        <Combobox.Item value={item}>{item}</Combobox.Item>
      {/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>
