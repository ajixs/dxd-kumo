<script>
import {
  LAYER_CARD_LAYERED_ROOT_CLASSES,
  layerCardVariants
} from "./layer-card-variants.js";
import { cn } from "../../utils/cn.js";

let {
  children,
  layered = true,
  class: klass = "",
  ...rest
} = $props();
</script>

<div
  class={cn(layered ? LAYER_CARD_LAYERED_ROOT_CLASSES : layerCardVariants(), klass)}
  data-kumo-component="LayerCard"
  {...rest}
>
  {@render children?.()}
</div>
