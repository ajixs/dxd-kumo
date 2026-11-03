<script>
  import { getContext } from "svelte";
  import { cn } from "../../utils/cn.js";
  import { INPUT_GROUP_SIZE } from "./input-group-variants.js";

  let { align = "start", class: klass = "", className = "", children, ...rest } = $props();

  const ctx = getContext("input-group");
  const size = $derived(ctx?.size ?? "base");
  const tokens = $derived(INPUT_GROUP_SIZE[size]);
</script>

<div
  data-slot={align === "start" ? "input-group-addon-start" : "input-group-addon-end"}
  class={cn(
    "pointer-events-none relative z-[1] flex shrink-0 items-center gap-1.5",
    "text-kumo-subtle",
    tokens.fontSize,
    "*:pointer-events-auto",
    align === "start" ? cn("-order-1", tokens.addonOuterStart, "pr-0") : cn("order-1", "pl-0", tokens.addonOuterEnd),
    klass,
    className,
  )}
  {...rest}
>
  {@render children?.()}
</div>
