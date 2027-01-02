<script>
  import { Button, LayerDialog, Text } from '@dxd/kumo';
</script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Open keyboard shortcuts</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Keyboard shortcuts</LayerDialog.Title>
    <LayerDialog.Description>
      Browse available shortcuts without changing a setting.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <div class="flex flex-col gap-5">
        <div class="rounded-lg border border-kumo-line p-4 text-kumo-subtle">
          Navigation and command shortcuts
        </div>
        <Text variant="secondary">
          The title frame stays visible, receives a divider once content
          scrolls, and the scroll mask indicates more content below.
        </Text>
        <div class="h-96"></div>
      </div>
    </LayerDialog.Body>
  </LayerDialog.Content>
</LayerDialog.Root>
