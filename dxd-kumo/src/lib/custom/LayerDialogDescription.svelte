<script>
  // `LayerDialog.Description` — optional supporting copy rendered directly
  // beneath the title inside the sticky title frame. Also becomes the
  // dialog's accessible description. Registers with `LayerDialog.Content`.
  import { getContext } from 'svelte';
  import { LAYER_DIALOG_SLOTS_KEY } from './layer-dialog-variants.js';

  let { children } = $props();

  const slots = getContext(LAYER_DIALOG_SLOTS_KEY);
  // Upstream allows at most one Description.
  if (slots) {
    if (slots.description) throw new Error(slots.compositionError);
    slots.description = children;
  }
</script>

<!-- The description renders inside the title frame via LayerDialog.Content. -->
