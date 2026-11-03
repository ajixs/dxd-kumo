<script>
import { LAYER_CARD_SECONDARY_CLASSES } from "./layer-card-variants.js";
import { cn } from "../../utils/cn.js";

let { children, className = "", ...rest } = $props();
</script>

<div class={cn(LAYER_CARD_SECONDARY_CLASSES, className)} {...rest}>
  {@render children?.()}
</div>
