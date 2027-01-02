<script>
  import { Button, Input, LayerDialog } from '@dxd/kumo';

  let profileName = $state('Alex Morgan');
  let profileEmail = $state('alex@example.com');
</script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Edit profile</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Edit profile</LayerDialog.Title>
    <LayerDialog.Description>
      Update the profile information shown to your teammates. Changes are not
      saved until you confirm.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <div class="flex flex-col gap-5">
        <Input label="Display name" bind:value={profileName} />
        <Input label="Email address" bind:value={profileEmail} type="email" />
      </div>
    </LayerDialog.Body>
    <LayerDialog.Actions dismissLabel="Cancel">
      <LayerDialog.Action disabled={!profileEmail || !profileName}>
        Save changes
      </LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>
