<script>
  import { Button, LayerDialog, Text } from '@dxd/kumo';

  let cleanupOpen = $state(false);
  let cleanupCount = $state(0);

  function handleOpenChange(nextOpen) {
    if (!nextOpen) cleanupCount += 1;
    cleanupOpen = nextOpen;
  }
</script>

<LayerDialog.Root bind:open={cleanupOpen} onOpenChange={handleOpenChange}>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Open draft</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Draft settings</LayerDialog.Title>
    <LayerDialog.Body>
      <Text variant="secondary">
        Cleanup has run {cleanupCount} time{cleanupCount === 1 ? '' : 's'}.
      </Text>
    </LayerDialog.Body>
  </LayerDialog.Content>
</LayerDialog.Root>
