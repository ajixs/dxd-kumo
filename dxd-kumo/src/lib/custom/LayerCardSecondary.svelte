<script>
import { LAYER_CARD_SECONDARY_CLASSES } from "./layer-card-variants.js";
import { cn } from "../../utils/cn.js";

let { children, class: klass = "", ...rest } = $props();
</script>

<div class={cn(LAYER_CARD_SECONDARY_CLASSES, klass)} {...rest}>
  {@render children?.()}
</div>
