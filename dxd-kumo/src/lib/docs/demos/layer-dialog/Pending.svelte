<script>
  import { Button, LayerDialog, Text } from '@dxd/kumo';

  let pending = $state(false);

  function save() {
    pending = true;
    setTimeout(() => {
      pending = false;
    }, 1500);
  }
</script>

<LayerDialog.Root dismissDisabled={pending}>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Save a setting</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Save a setting</LayerDialog.Title>
    <LayerDialog.Description>
      While saving, Close, Escape, and backdrop dismissals are blocked
      together.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <Text variant="secondary">
        Programmatic closes still work, so a successful save can dismiss the
        dialog through a bound open prop.
      </Text>
    </LayerDialog.Body>
    <LayerDialog.Actions>
      <LayerDialog.Action loading={pending} onclick={save}>Save changes</LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>
