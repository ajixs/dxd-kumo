<script>
  import { Autocomplete } from '@dxd/kumo';

  const { contains } = Autocomplete.useFilter();
  const filter = (item, query) => contains(item.label, query);

  const countries = [
    { code: 'us', label: 'United States' },
    { code: 'gb', label: 'United Kingdom' },
    { code: 'de', label: 'Germany' },
    { code: 'fr', label: 'France' },
    { code: 'jp', label: 'Japan' },
    { code: 'cn', label: 'China' },
    { code: 'in', label: 'India' },
    { code: 'br', label: 'Brazil' },
    { code: 'ca', label: 'Canada' },
    { code: 'au', label: 'Australia' },
    { code: 'mx', label: 'Mexico' },
    { code: 'kr', label: 'South Korea' },
    { code: 'it', label: 'Italy' },
    { code: 'es', label: 'Spain' },
    { code: 'nl', label: 'Netherlands' },
    { code: 'se', label: 'Sweden' },
    { code: 'no', label: 'Norway' },
    { code: 'pl', label: 'Poland' },
    { code: 'ar', label: 'Argentina' },
    { code: 'za', label: 'South Africa' },
  ];

  let value = $state('');
</script>

<div class="w-80">
  <Autocomplete
    items={countries}
    bind:value
    label="Country"
    error={{ message: 'Please enter a valid country', match: true }}
    {filter}
  >
    <Autocomplete.InputGroup placeholder="Search countries…" />
    <Autocomplete.Content>
      <Autocomplete.List>
        {#snippet render(item)}
          <Autocomplete.Item value={item}>{item.label}</Autocomplete.Item>
        {/snippet}
      </Autocomplete.List>
    </Autocomplete.Content>
  </Autocomplete>
</div>
