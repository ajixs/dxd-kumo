<script>
  import { Combobox } from '@dxd/kumo';

  const fruits = [
    'Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry', 'Blueberry',
    'Cantaloupe', 'Cherry',
  ];

  let xsValue = $state(null);
  let smValue = $state(null);
  let baseValue = $state(null);
  let lgValue = $state(null);
</script>

<div class="flex flex-wrap items-center gap-4">
  <Combobox size="xs" items={fruits.slice(0, 8)} bind:value={xsValue}>
    <Combobox.TriggerInput class="w-[200px]" aria-label="Extra small (xs)" placeholder="Extra small (xs)" />
    <Combobox.Content>
      <Combobox.Empty />
      <Combobox.List>
        {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
      </Combobox.List>
    </Combobox.Content>
  </Combobox>
  <Combobox size="sm" items={fruits.slice(0, 8)} bind:value={smValue}>
    <Combobox.TriggerInput class="w-[200px]" aria-label="Small (sm)" placeholder="Small (sm)" />
    <Combobox.Content>
      <Combobox.Empty />
      <Combobox.List>
        {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
      </Combobox.List>
    </Combobox.Content>
  </Combobox>
  <Combobox size="base" items={fruits.slice(0, 8)} bind:value={baseValue}>
    <Combobox.TriggerInput class="w-[200px]" aria-label="Base (default)" placeholder="Base (default)" />
    <Combobox.Content>
      <Combobox.Empty />
      <Combobox.List>
        {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
      </Combobox.List>
    </Combobox.Content>
  </Combobox>
  <Combobox size="lg" items={fruits.slice(0, 8)} bind:value={lgValue}>
    <Combobox.TriggerInput class="w-[200px]" aria-label="Large (lg)" placeholder="Large (lg)" />
    <Combobox.Content>
      <Combobox.Empty />
      <Combobox.List>
        {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
      </Combobox.List>
    </Combobox.Content>
  </Combobox>
</div>
