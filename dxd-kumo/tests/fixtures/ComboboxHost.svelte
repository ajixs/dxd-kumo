<script>
  // Hosts for the Combobox audit. Two trees: single-select TriggerInput and
  // multi-select TriggerMultipleWithInput, so both input bridges are exercised.
  // Only props the port actually exposes are used: `open`/`inputValue` are not
  // bindable here, so state is observed through the callbacks instead.
  import { Combobox } from '../../src/lib/custom/index.js';

  let { mode = 'single', onValueChange = () => {} } = $props();

  const fruits = ['Apple', 'Apricot', 'Banana', 'Blackberry', 'Blueberry'];

  let single = $state('');
  let multi = $state([]);
</script>

{#if mode === 'single'}
  <Combobox items={fruits} bind:value={single} onValueChange={(v) => onValueChange(v)}>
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
{:else}
  <Combobox items={fruits} bind:value={multi} multiple onValueChange={(v) => onValueChange(v)}>
    <Combobox.TriggerMultipleWithInput placeholder="Pick fruits">
      {#snippet renderItem(selected)}
        <Combobox.Chip value={selected}>{selected}</Combobox.Chip>
      {/snippet}
    </Combobox.TriggerMultipleWithInput>
    <Combobox.Content>
      <Combobox.Empty />
      <Combobox.List>
        {#snippet children(item)}
          <Combobox.Item value={item}>{item}</Combobox.Item>
        {/snippet}
      </Combobox.List>
    </Combobox.Content>
  </Combobox>
{/if}
