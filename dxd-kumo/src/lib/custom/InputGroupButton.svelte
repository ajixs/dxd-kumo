<script>
  import { getContext } from "svelte";
  import { cn } from "../../utils/cn.js";
  import { COMPACT_BUTTON_SIZE } from "./input-group-variants.js";
  import Button from "./Button.svelte";
  import Tooltip from "./Tooltip.svelte";

  let {
    children,
    className = "",
    variant = "ghost",
    size = undefined,
    disabled = undefined,
    tooltip = null,
    tooltipSide = "bottom",
    icon = null,
    ...rest
  } = $props();

  const ctx = getContext("input-group");
  const isDisabled = $derived(disabled ?? ctx?.disabled ?? false);
  const effSize = $derived(size ?? COMPACT_BUTTON_SIZE[ctx?.size ?? "base"] ?? "sm");
  const ariaLabel = $derived(typeof tooltip === "string" && !rest["aria-label"] ? tooltip : undefined);
</script>

{#if tooltip}
  <Tooltip content={tooltip} side={tooltipSide}>
    <Button type="button" disabled={isDisabled} aria-label={ariaLabel} {...rest} {icon} {variant} size={effSize} class={cn("pointer-events-auto shadow-none focus:ring-0 focus-visible:ring-[1.5px] focus-visible:ring-kumo-focus/50", className)}>
      {@render children?.()}
    </Button>
  </Tooltip>
{:else}
  <Button type="button" disabled={isDisabled} aria-label={ariaLabel} {...rest} {icon} {variant} size={effSize} class={cn("pointer-events-auto shadow-none focus:ring-0 focus-visible:ring-[1.5px] focus-visible:ring-kumo-focus/50", className)}>
    {@render children?.()}
  </Button>
{/if}
