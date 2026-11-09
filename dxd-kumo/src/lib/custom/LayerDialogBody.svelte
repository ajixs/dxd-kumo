<script>
  // `LayerDialog.Body` — the scrollable content region. The component only
  // registers its children snippet; the surrounding `LayerDialog.Content`
  // renders the title frame + scroll area chrome around it (upstream moves
  // React children into the Body's layout via the BodySlots context).
  import { getContext } from 'svelte';
  import { LAYER_DIALOG_SLOTS_KEY } from './layer-dialog-variants.js';

  let { children } = $props();

  const slots = getContext(LAYER_DIALOG_SLOTS_KEY);
  // Upstream requires exactly one Body.
  if (slots) {
    if (slots.body) throw new Error(slots.compositionError);
    slots.body = children;
  }
</script>

<!-- The body content renders inside the scroll area via LayerDialog.Content. -->
