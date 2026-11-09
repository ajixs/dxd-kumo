<script>
  // `LayerDialog.Title` — a heading that labels the dialog for accessibility.
  // The component registers its children snippet with the surrounding
  // `LayerDialog.Content`, which renders it inside the sticky title frame
  // (upstream collects React children and hands them to Body via context).
  import { getContext, onMount } from 'svelte';
  import { LAYER_DIALOG_SLOTS_KEY } from './layer-dialog-variants.js';

  let { children } = $props();

  const slots = getContext(LAYER_DIALOG_SLOTS_KEY);
  // Upstream allows exactly one Title; a second registration is a composition
  // error and must throw with the same message.
  if (slots) {
    if (slots.title) throw new Error(slots.compositionError);
    slots.title = children;
  }
</script>

<!-- The title renders inside the title frame via LayerDialog.Content. -->
