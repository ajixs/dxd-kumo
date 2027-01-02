<script>
  import { Button, LayerDialog, Text } from '@dxd/kumo';
</script>

{#snippet saveAsDraftSnippet()}
  Save as draft
{/snippet}

<div class="flex flex-wrap justify-center gap-3">
  <LayerDialog.Root>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button {...props}>Edit deployment</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content>
      <LayerDialog.Title>Save deployment</LayerDialog.Title>
      <LayerDialog.Description>
        Deploy these changes now, or keep them as a draft.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <Text variant="secondary">
          The alternate save outcome is related to the primary action, so it
          lives in its split-button menu rather than as an unrelated footer
          button.
        </Text>
      </LayerDialog.Body>
      <LayerDialog.Actions>
        <LayerDialog.Action menu={[saveAsDraftSnippet]} menuLabel="Save options">
          Save and deploy
        </LayerDialog.Action>
      </LayerDialog.Actions>
    </LayerDialog.Content>
  </LayerDialog.Root>

  <LayerDialog.Alert>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button variant="secondary" {...props}>Delete deployment</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content>
      <LayerDialog.Title>Delete deployment</LayerDialog.Title>
      <LayerDialog.Description>
        This permanently removes the deployment and cannot be undone.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <Text variant="secondary">
          The destructive split button keeps every part of the action,
          including the menu trigger, visually consistent.
        </Text>
      </LayerDialog.Body>
      <LayerDialog.Actions>
        <LayerDialog.Action menu={[saveAsDraftSnippet]} menuLabel="Delete options" variant="destructive">
          Delete deployment
        </LayerDialog.Action>
      </LayerDialog.Actions>
    </LayerDialog.Content>
  </LayerDialog.Alert>
</div>
