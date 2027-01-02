<script>
  import { Combobox, Text } from '@dxd/kumo';

  const databasesWithDisabled = [
    { value: 'postgres', label: 'PostgreSQL' },
    { value: 'mysql', label: 'MySQL' },
    { value: 'mariadb', label: 'MariaDB', disabled: true, reason: 'Beta' },
    { value: 'mongodb', label: 'MongoDB' },
    { value: 'cassandra', label: 'Apache Cassandra', disabled: true, reason: 'Coming soon' },
    { value: 'redis', label: 'Redis' },
    { value: 'd1', label: 'Cloudflare D1' },
  ];

  let disabledItemValue = $state(null);
</script>

<div class="w-full max-w-xs">
  <Combobox items={databasesWithDisabled} bind:value={disabledItemValue}>
    <Combobox.TriggerInput aria-label="Select database" placeholder="Select database" />
    <Combobox.Content>
      <Combobox.Empty />
      <Combobox.List>
        {#snippet children(item)}
          <Combobox.Item value={item} disabled={item.disabled}>
            <span>
              {item.label}
              {#if item.reason}
                <Text variant="secondary" size="xs" as="span"> — {item.reason}</Text>
              {/if}
            </span>
          </Combobox.Item>
        {/snippet}
      </Combobox.List>
    </Combobox.Content>
  </Combobox>
</div>
