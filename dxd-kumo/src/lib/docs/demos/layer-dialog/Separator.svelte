<script>
  import { Button, LayerDialog, Text } from '@dxd/kumo';
</script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Review deployment</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Deployment summary</LayerDialog.Title>
    <LayerDialog.Description>
      Review the configuration before deploying.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <Text variant="secondary">
        production-api will deploy to the global network.
      </Text>
      <LayerDialog.Separator />
      <Text variant="secondary">
        The deployment uses compatibility date 2026-10-26.
      </Text>
    </LayerDialog.Body>
    <LayerDialog.Actions>
      <LayerDialog.Action>Deploy</LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>
