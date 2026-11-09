<script>
  // `LayerDialog.Actions` — a footer with an automatic dismiss button and
  // exactly one `LayerDialog.Action`. Registers its children snippet and the
  // `dismissLabel` prop with the surrounding `LayerDialog.Content`; the
  // dismiss button label defaults to "Close" ("Cancel" inside an Alert).
  import { getContext } from 'svelte';
  import { LAYER_DIALOG_SLOTS_KEY } from './layer-dialog-variants.js';

  let { dismissLabel = undefined, children } = $props();

  const slots = getContext(LAYER_DIALOG_SLOTS_KEY);
  // Upstream allows at most one Actions group.
  if (slots) {
    if (slots.actions) throw new Error(slots.compositionError);
    // The props object is a reactive proxy in Svelte 5, so reading
    // `dismissLabel` later stays in sync with prop updates.
    slots.actions = { get dismissLabel() { return dismissLabel; }, children };
  }
</script>

<!-- The actions render in the footer via LayerDialog.Content. -->
