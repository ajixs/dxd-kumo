<script>
  import { Button, LayerDialog, Text } from '@dxd/kumo';
</script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Open top-aligned dialog</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content verticalAlign="top">
    <LayerDialog.Title>Top-aligned dialog</LayerDialog.Title>
    <LayerDialog.Body>
      <Text variant="secondary">Mobile dialogs remain bottom sheets.</Text>
    </LayerDialog.Body>
  </LayerDialog.Content>
</LayerDialog.Root>
