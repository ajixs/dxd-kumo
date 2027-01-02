<script>
  import { Button, LayerDialog } from '@dxd/kumo';

  let maxHeightOpen = $state(false);
  let verticalAlign = $state('center');

  function openAt(align) {
    verticalAlign = align;
    maxHeightOpen = true;
  }
</script>

<div class="mb-3 flex flex-wrap gap-2">
  <Button onclick={() => openAt('center')}>Centered, tall content</Button>
  <Button onclick={() => openAt('top')}>Top-aligned, tall content</Button>
</div>
<LayerDialog.Root bind:open={maxHeightOpen}>
  <LayerDialog.Content {verticalAlign}>
    <LayerDialog.Title>Audit log</LayerDialog.Title>
    <LayerDialog.Description>
      The dialog grows with its content until it reaches the viewport cap,
      then only the body scrolls.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <ol class="flex flex-col gap-2">
        {#each Array.from({ length: 40 }, (_, index) => index) as index (index)}
          <li class="rounded-lg border border-kumo-line px-3 py-2 text-kumo-subtle">
            Entry {index + 1}
          </li>
        {/each}
      </ol>
    </LayerDialog.Body>
    <LayerDialog.Actions>
      <LayerDialog.Action>Export log</LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>
