<script>
import {
  LAYER_CARD_LAYERED_ROOT_CLASSES,
  layerCardVariants
} from "./layer-card-variants.js";
import { cn } from "../../utils/cn.js";

let {
  children,
  layered = undefined,
  render = undefined,
  class: klass = "",
  className = "",
  ...rest
} = $props();

let hasSections = $state(false);

// Auto-detect: tandai root saat mount, cek ada Primary/Secondary.
// Hindari bind:this (pernah break reaktivitas di SidebarNav).
function detectSections(node) {
  hasSections = node.querySelector("[data-kumo-layer-section]") !== null;
}

// Auto-detect: ada Primary/Secondary -> layered. Prop layered override manual.
let isLayered = $derived(layered ?? hasSections);
</script>

{#if render}
  {@render render({ layered: isLayered, className: cn(isLayered ? LAYER_CARD_LAYERED_ROOT_CLASSES : layerCardVariants(), klass) })}
{:else}
<div
  use:detectSections
  class={cn(isLayered ? LAYER_CARD_LAYERED_ROOT_CLASSES : layerCardVariants(), klass, className)}
  data-kumo-component="LayerCard"
  {...rest}
>
  {@render children?.()}
</div>
{/if}
