<script>
  // Fixture host for LayerDialog tests.
  import LayerDialog from '../../src/lib/custom/layer-dialog-compound.js';
  import Button from '../../src/lib/custom/Button.svelte';

  let {
    alert = false,
    open = true,
    dismissDisabled = false,
    withDescription = true,
    withActions = false,
    dismissLabel = undefined,
    menu = false,
    separator = false,
    doubleDescription = false,
    onOpenChange = undefined,
  } = $props();
</script>

{#snippet openButton({ props })}
  <Button {...props}>Open dialog</Button>
{/snippet}

{#if alert}
  <LayerDialog.Alert bind:open {dismissDisabled} {onOpenChange}>
    <LayerDialog.Trigger render={openButton} />
    <LayerDialog.Content>
      <LayerDialog.Title>Fixture Title</LayerDialog.Title>
      {#if withDescription}
        <LayerDialog.Description>Fixture description text.</LayerDialog.Description>
      {/if}
      {#if doubleDescription}
        <LayerDialog.Description>Second description.</LayerDialog.Description>
      {/if}
      <LayerDialog.Body>
        <p>Fixture body content.</p>
        {#if separator}
          <LayerDialog.Separator />
          <p>Fixture body content after the divider.</p>
        {/if}
      </LayerDialog.Body>
      {#if withActions}
        <LayerDialog.Actions {dismissLabel}>
          {#if menu}
            <LayerDialog.Action menu={[() => 'Save as draft']} menuLabel="Save options">
              Save and deploy
            </LayerDialog.Action>
          {:else}
            <LayerDialog.Action>Confirm</LayerDialog.Action>
          {/if}
        </LayerDialog.Actions>
      {/if}
    </LayerDialog.Content>
  </LayerDialog.Alert>
{:else}
  <LayerDialog.Root bind:open {dismissDisabled} {onOpenChange}>
    <LayerDialog.Trigger render={openButton} />
    <LayerDialog.Content>
      <LayerDialog.Title>Fixture Title</LayerDialog.Title>
      {#if withDescription}
        <LayerDialog.Description>Fixture description text.</LayerDialog.Description>
      {/if}
      {#if doubleDescription}
        <LayerDialog.Description>Second description.</LayerDialog.Description>
      {/if}
      <LayerDialog.Body>
        <p>Fixture body content.</p>
        {#if separator}
          <LayerDialog.Separator />
          <p>Fixture body content after the divider.</p>
        {/if}
      </LayerDialog.Body>
      {#if withActions}
        <LayerDialog.Actions {dismissLabel}>
          {#if menu}
            <LayerDialog.Action menu={[() => 'Save as draft']} menuLabel="Save options">
              Save and deploy
            </LayerDialog.Action>
          {:else}
            <LayerDialog.Action>Confirm</LayerDialog.Action>
          {/if}
        </LayerDialog.Actions>
      {/if}
    </LayerDialog.Content>
  </LayerDialog.Root>
{/if}
