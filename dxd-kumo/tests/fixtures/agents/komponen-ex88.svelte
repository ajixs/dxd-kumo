<script>
  import { Button, LayerDialog } from '@dxd/kumo';
</script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props })}<Button {...props}>Open settings</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Configure hostname</LayerDialog.Title>
    <LayerDialog.Description>Saved changes apply immediately.</LayerDialog.Description>
    <LayerDialog.Body>Form goes here.</LayerDialog.Body>
    <LayerDialog.Actions>
      <LayerDialog.Action>Save hostname</LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>
