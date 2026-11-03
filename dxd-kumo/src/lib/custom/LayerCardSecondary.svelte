<script>
import { LAYER_CARD_SECONDARY_CLASSES } from "./layer-card-variants.js";
import { cn } from "../../utils/cn.js";

let { children, class: klass = "", ...rest } = $props();
</script>

<div class={cn(LAYER_CARD_SECONDARY_CLASSES, klass)} data-kumo-layer-section="secondary" {...rest}>
  {@render children?.()}
</div>
