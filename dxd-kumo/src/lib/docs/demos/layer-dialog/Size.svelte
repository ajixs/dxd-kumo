<script>
  import { Button, Input, LayerDialog } from '@dxd/kumo';

  let sizeOpen = $state(false);
  let size = $state('base');

  function openAtSize(nextSize) {
    size = nextSize;
    sizeOpen = true;
  }
</script>

<div class="mb-3 flex flex-wrap gap-2">
  <Button onclick={() => openAtSize('sm')}>Small</Button>
  <Button onclick={() => openAtSize('base')}>Default</Button>
  <Button onclick={() => openAtSize('lg')}>Large</Button>
  <Button onclick={() => openAtSize('xl')}>Extra large</Button>
</div>
<LayerDialog.Root bind:open={sizeOpen}>
  <LayerDialog.Content {size}>
    <LayerDialog.Title>Review deployment configuration</LayerDialog.Title>
    <LayerDialog.Description>
      Confirm the service details and routing configuration before this
      deployment is created.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <div class="grid gap-5 sm:grid-cols-2">
        <Input label="Service name" value="production-api" />
        <Input label="Environment" value="Production" />
        <Input label="Hostname" value="api.example.com" />
        <Input label="Compatibility date" value="2026-09-09" />
      </div>
    </LayerDialog.Body>
    <LayerDialog.Actions>
      <LayerDialog.Action>Create deployment</LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>
