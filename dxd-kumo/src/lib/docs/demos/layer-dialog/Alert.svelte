<script>
  import { Button, Input, LayerDialog, Text } from '@dxd/kumo';

  const workerName = 'example-worker';
  let confirmation = $state('');
</script>

<LayerDialog.Alert>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button variant="secondary-destructive" {...props}>Delete Worker</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Delete Worker</LayerDialog.Title>
    <LayerDialog.Description>
      Deleting example-worker is permanent.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <div class="flex flex-col gap-5">
        <Text variant="secondary">
          This deletes the Worker, deployments, and configuration. If this
          Worker consumes Queues, those connections are removed first.
          Queues, D1 databases, and messages stay in your account.
        </Text>
        <Input
          label="Type example-worker to confirm"
          bind:value={confirmation}
          placeholder={workerName}
        />
      </div>
    </LayerDialog.Body>
    <LayerDialog.Actions>
      <LayerDialog.Action disabled={confirmation !== workerName} variant="destructive">
        Delete Worker
      </LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Alert>
