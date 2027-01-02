<script>
  import { Button, Input, LayerDialog } from '@dxd/kumo';

  let hostname = $state('api.example.com');
  let displayName = $state('Production API');
</script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Open settings</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Configure custom hostname</LayerDialog.Title>
    <LayerDialog.Description>
      Route requests for this hostname to your Worker.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <div class="flex flex-col gap-5">
        <Input label="Hostname" bind:value={hostname} />
        <Input label="Display name" bind:value={displayName} />
      </div>
    </LayerDialog.Body>
    <LayerDialog.Actions>
      <LayerDialog.Action disabled={!hostname || !displayName}>
        Save hostname
      </LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>
