<script>
  // Host for the LayerDialog slot-shape audit: every combination of
  // Title / Description / Body / Actions must open without throwing.
  import { LayerDialog } from '../../src/lib/custom/index.js';
  import Button from '../../src/lib/custom/Button.svelte';

  let {
    withTitle = true,
    withDescription = false,
    withBody = true,
    withActions = false,
    withActionChild = false,
    dismissLabel = undefined,
  } = $props();
</script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props })}<Button {...props}>Open</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    {#if withTitle}<LayerDialog.Title>Dialog title</LayerDialog.Title>{/if}
    {#if withDescription}<LayerDialog.Description>Dialog description.</LayerDialog.Description>{/if}
    {#if withBody}<LayerDialog.Body>Dialog body.</LayerDialog.Body>{/if}
    {#if withActions}
      <LayerDialog.Actions {dismissLabel}>
        {#if withActionChild}<LayerDialog.Action>Confirm</LayerDialog.Action>{/if}
      </LayerDialog.Actions>
    {/if}
  </LayerDialog.Content>
</LayerDialog.Root>
