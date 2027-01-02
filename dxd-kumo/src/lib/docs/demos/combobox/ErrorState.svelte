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

  let errorValue = $state(null);
</script>

<div class="w-full max-w-xs">
  <Combobox
    items={databases}
    bind:value={errorValue}
    label="Database"
    error={{ message: 'Please select a database', match: true }}
  >
    <Combobox.TriggerInput placeholder="Select database" />
    <Combobox.Content>
      <Combobox.Empty />
      <Combobox.List>
        {#snippet children(item)}<Combobox.Item value={item}>{item.label}</Combobox.Item>{/snippet}
      </Combobox.List>
    </Combobox.Content>
  </Combobox>
</div>
