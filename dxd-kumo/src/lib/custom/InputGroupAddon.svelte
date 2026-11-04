<script>
  import { getContext } from "svelte";
  import { cn } from "../../utils/cn.js";
  import { INPUT_GROUP_SIZE } from "./input-group-variants.js";

  let { align = "start", class: klass = "", children, ...rest } = $props();

  const ctx = getContext("input-group");
  const size = $derived(ctx?.size ?? "base");
  const tokens = $derived(INPUT_GROUP_SIZE[size]);

  // Addon padding shrinks when it wraps a Button, whose own padding already
  // provides the visual gap. Detected from the rendered DOM after mount.
  let containsButton = $state(false);
  const ICON_CLASS = "[&_svg]:size-[var(--ig-icon)] [&_svg]:shrink-0";

  function watchButtons(node) {
    if (!node || typeof MutationObserver === "undefined") return;
    const update = () => {
      const next = node.querySelector('[data-slot="input-group-button"]') !== null;
      if (next !== containsButton) containsButton = next;
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(node, { childList: true, subtree: true });
    return () => observer.disconnect();
  }

  const outerClass = $derived(
    align === "start"
      ? cn("-order-1", containsButton ? tokens.addonButtonOuterStart : tokens.addonOuterStart, "pr-0")
      : cn("order-1", "pl-0", containsButton ? tokens.addonButtonOuterEnd : tokens.addonOuterEnd)
  );
</script>

<div
  data-slot={align === "start" ? "input-group-addon-start" : "input-group-addon-end"}
  style={`--ig-icon:${tokens.iconSize}px`}
  class={cn(
    "pointer-events-none relative z-[1] flex shrink-0 items-center gap-1.5",
    "text-kumo-subtle",
    tokens.fontSize,
    "*:pointer-events-auto",
    ICON_CLASS,
    outerClass,
    klass
  )}
  {@attach watchButtons}
  {...rest}
>
  {@render children?.()}
</div>
