<script>
  import { Combobox } from '@dxd/kumo';

  const databases = [
    { value: 'postgres', label: 'PostgreSQL' },
    { value: 'mysql', label: 'MySQL' },
    { value: 'mariadb', label: 'MariaDB' },
    { value: 'mongodb', label: 'MongoDB' },
    { value: 'redis', label: 'Redis' },
    { value: 'sqlite', label: 'SQLite' },
    { value: 'cassandra', label: 'Apache Cassandra' },
    { value: 'dynamodb', label: 'Amazon DynamoDB' },
    { value: 'couchdb', label: 'CouchDB' },
    { value: 'neo4j', label: 'Neo4j' },
    { value: 'elasticsearch', label: 'Elasticsearch' },
    { value: 'cockroachdb', label: 'CockroachDB' },
    { value: 'timescaledb', label: 'TimescaleDB' },
    { value: 'clickhouse', label: 'ClickHouse' },
    { value: 'firestore', label: 'Google Firestore' },
    { value: 'supabase', label: 'Supabase' },
    { value: 'planetscale', label: 'PlanetScale' },
    { value: 'fauna', label: 'Fauna' },
    { value: 'd1', label: 'Cloudflare D1' },
    { value: 'turso', label: 'Turso' },
  ];

  const databaseItems = Combobox.createItems(databases, {
    getValue: (database) => database.value,
    getLabel: (database) => database.label,
  });

  let createItemsValue = $state(null);
</script>

<Combobox items={databaseItems} bind:value={createItemsValue}>
  <Combobox.TriggerValue class="w-[240px]" placeholder="Select a database" />
  <Combobox.Content>
    <Combobox.Empty>No databases found.</Combobox.Empty>
    <Combobox.List>
      {#snippet children(database)}
        <Combobox.Item value={database}>{database.label}</Combobox.Item>
      {/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>
