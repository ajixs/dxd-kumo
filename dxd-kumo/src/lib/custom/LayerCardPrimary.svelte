<script>
import { LAYER_CARD_PRIMARY_CLASSES } from "./layer-card-variants.js";
import { cn } from "../../utils/cn.js";

let { children, class: klass = "", ...rest } = $props();
</script>

<div class={cn(LAYER_CARD_PRIMARY_CLASSES, klass)} {...rest}>
  {@render children?.()}
</div>
