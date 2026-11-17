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

// Auto-detect: mark the root on mount, check for Primary/Secondary.
// Avoid bind:this (it once broke reactivity in SidebarNav).
function detectSections(node) {
  hasSections = node.querySelector("[data-kumo-layer-section]") !== null;
}

// Auto-detect: Primary/Secondary present -> layered. The `layered` prop overrides manually.
let isLayered = $derived(layered ?? hasSections);
</script>

<!--
  The `render` branch used to drop two things:
    - `...rest`  — <LayerCard id="x" data-testid="y" render={...}> lost both.
    - `className` — only `class` reached the cn(); className was silently ignored.

  Upstream merges them (useRender + mergeProps(defaultProps, props, { children })),
  so this was a divergence, not a design choice. Both are handled now: className is
  folded into the computed class, and the remaining attributes are handed to the
  snippet as `props` so the consumer can spread them onto its own element.

  `props` is additive — existing snippets that destructure only `{ className }` keep
  working unchanged, which is why CommandPaletteDialog needed no edit.
-->
{#if render}
  {@render render({
    layered: isLayered,
    className: cn(
      isLayered ? LAYER_CARD_LAYERED_ROOT_CLASSES : layerCardVariants(),
      klass,
      className,
    ),
    props: rest,
  })}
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
