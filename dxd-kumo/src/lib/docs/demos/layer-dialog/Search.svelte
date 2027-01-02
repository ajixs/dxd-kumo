<script>
  import { Button, Input, LayerDialog, Text } from '@dxd/kumo';

  const workers = [
    'production-api',
    'staging-api',
    'image-resizer',
    'auth-gateway',
    'email-router',
    'analytics-ingest',
  ];

  let query = $state('');
  const matches = $derived(
    workers.filter((worker) =>
      worker.toLowerCase().includes(query.trim().toLowerCase()),
    ),
  );
</script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Choose a Worker</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Choose a Worker</LayerDialog.Title>
    <LayerDialog.Description>
      Select the Worker that handles requests for this route.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <div class="flex flex-col gap-3">
        <Input
          aria-label="Search Workers"
          bind:value={query}
          placeholder="Search Workers"
          type="search"
        />
        {#if matches.length > 0}
          <ul class="flex flex-col divide-y divide-kumo-hairline rounded-lg border border-kumo-hairline">
            {#each matches as worker (worker)}
              <li class="px-3 py-2 text-kumo-default">{worker}</li>
            {/each}
          </ul>
        {:else}
          <Text variant="secondary">No Workers match "{query}".</Text>
        {/if}
      </div>
    </LayerDialog.Body>
  </LayerDialog.Content>
</LayerDialog.Root>
