<script>
  import { Combobox } from '@dxd/kumo';

  const servers = [
    {
      group: 'Asia',
      items: [
        { value: 'japan', label: 'Japan' },
        { value: 'china', label: 'China' },
        { value: 'singapore', label: 'Singapore' },
        { value: 'south-korea', label: 'South Korea' },
        { value: 'india', label: 'India' },
        { value: 'hong-kong', label: 'Hong Kong' },
        { value: 'taiwan', label: 'Taiwan' },
        { value: 'thailand', label: 'Thailand' },
      ],
    },
    {
      group: 'Europe',
      items: [
        { value: 'germany', label: 'Germany' },
        { value: 'france', label: 'France' },
        { value: 'italy', label: 'Italy' },
        { value: 'uk', label: 'United Kingdom' },
        { value: 'netherlands', label: 'Netherlands' },
        { value: 'spain', label: 'Spain' },
        { value: 'poland', label: 'Poland' },
        { value: 'sweden', label: 'Sweden' },
      ],
    },
    {
      group: 'North America',
      items: [
        { value: 'us-east', label: 'United States (East)' },
        { value: 'us-west', label: 'United States (West)' },
        { value: 'canada', label: 'Canada' },
        { value: 'mexico', label: 'Mexico' },
      ],
    },
    {
      group: 'South America',
      items: [
        { value: 'brazil', label: 'Brazil' },
        { value: 'argentina', label: 'Argentina' },
        { value: 'chile', label: 'Chile' },
      ],
    },
    {
      group: 'Oceania',
      items: [
        { value: 'australia', label: 'Australia' },
        { value: 'new-zealand', label: 'New Zealand' },
      ],
    },
  ];

  const serverItems = servers.flatMap((g) => g.items);

  let serverValue = $state(null);
</script>

<Combobox items={serverItems} bind:value={serverValue}>
  <Combobox.TriggerInput class="w-[200px]" aria-label="Select server" placeholder="Select server" />
  <Combobox.Content>
    <Combobox.Empty />
    <Combobox.List items={servers}>
      {#snippet children(group)}
        <Combobox.Group items={group.items}>
          <Combobox.GroupLabel>{group.group}</Combobox.GroupLabel>
          <Combobox.Collection items={group.items}>
            {#snippet children(item)}
              <Combobox.Item value={item}>{item.label}</Combobox.Item>
            {/snippet}
          </Combobox.Collection>
        </Combobox.Group>
      {/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>
