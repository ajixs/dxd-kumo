<script>
  import { Autocomplete } from '@dxd/kumo';

  const servers = [
    {
      value: 'North America',
      items: [
        { label: 'US East (Virginia)', value: 'us-east-1' },
        { label: 'US West (Oregon)', value: 'us-west-2' },
        { label: 'Canada (Central)', value: 'ca-central-1' },
      ],
    },
    {
      value: 'Europe',
      items: [
        { label: 'EU West (Ireland)', value: 'eu-west-1' },
        { label: 'EU Central (Frankfurt)', value: 'eu-central-1' },
        { label: 'EU North (Stockholm)', value: 'eu-north-1' },
      ],
    },
    {
      value: 'Asia Pacific',
      items: [
        { label: 'AP Southeast (Singapore)', value: 'ap-southeast-1' },
        { label: 'AP Northeast (Tokyo)', value: 'ap-northeast-1' },
        { label: 'AP South (Mumbai)', value: 'ap-south-1' },
      ],
    },
  ];

  let value = $state('');
</script>

<Autocomplete items={servers} bind:value>
  <Autocomplete.InputGroup aria-label="Select region" placeholder="Select region…" />
  <Autocomplete.Content>
    <Autocomplete.List>
      {#each servers as group (group.value)}
        <Autocomplete.Group items={group.items}>
          <Autocomplete.GroupLabel>{group.value}</Autocomplete.GroupLabel>
          <Autocomplete.Collection>
            {#snippet render(item)}
              <Autocomplete.Item value={item}>{item.label}</Autocomplete.Item>
            {/snippet}
          </Autocomplete.Collection>
        </Autocomplete.Group>
      {/each}
    </Autocomplete.List>
  </Autocomplete.Content>
</Autocomplete>
