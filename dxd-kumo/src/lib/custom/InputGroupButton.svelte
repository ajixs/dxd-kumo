<script>
  import { getContext } from "svelte";
  import { cn } from "../../utils/cn.js";
  import { COMPACT_BUTTON_SIZE, INPUT_GROUP_SIZE } from "./input-group-variants.js";
  import Button from "./Button.svelte";
  import Tooltip from "./Tooltip.svelte";

  let {
    children,
    class: klass = "",
    variant = "ghost",
    size = undefined,
    disabled = undefined,
    tooltip = null,
    tooltipSide = "bottom",
    icon = null,
    ...rest
  } = $props();

  const ctx = getContext("input-group");

  let node = $state();
  const isInsideAddon = $derived(
    Boolean(node?.closest('[data-slot="input-group-addon-start"], [data-slot="input-group-addon-end"]'))
  );

  // Individual mode: the button owns its border and matches the input height.
  // Buttons nested in an Addon always belong to the shared container zone.
  const isIndividual = $derived(
    (ctx?.focusMode === "individual" || ctx?.focusMode === "hybrid") && !isInsideAddon
  );

  const isDisabled = $derived(disabled ?? ctx?.disabled ?? false);
  const groupSize = $derived(ctx?.size ?? "base");
  const effSize = $derived(
    size ?? (isIndividual ? groupSize : (COMPACT_BUTTON_SIZE[groupSize] ?? "sm"))
  );
  const iconSize = $derived(INPUT_GROUP_SIZE[groupSize].iconSize);
  const ariaLabel = $derived(
    typeof tooltip === "string" && !rest["aria-label"] ? tooltip : undefined
  );

  $effect(() => {
    if (!import.meta.env.DEV || !ctx) return;
    if (variant === "ghost" && !isInsideAddon) {
      console.warn(
        "[Kumo InputGroupButton]: Ghost buttons should be wrapped in <InputGroupAddon> for correct spacing."
      );
    }
    if (size !== undefined) {
      console.warn("[Kumo InputGroupButton]: Set `size` on <InputGroup> instead of <InputGroupButton>.");
    }
  });

  const buttonClass = $derived(
    cn(
      "pointer-events-auto shadow-none focus:ring-0",
      isIndividual
        ? "relative h-full! rounded-none border border-kumo-line ring-0 focus-visible:ring-0 first:rounded-l-[inherit] last:rounded-r-[inherit] not-first:-ml-px hover:z-1 focus:z-2 focus-visible:border-kumo-focus/50 disabled:bg-kumo-overlay disabled:text-kumo-inactive!"
        : "focus-visible:ring-[1.5px] focus-visible:ring-kumo-focus/50",
      klass
    )
  );
</script>

{#snippet tooltipTrigger({ props } = {})}
  <Button {...rest} {...props} type="button" disabled={isDisabled} aria-label={ariaLabel ?? rest["aria-label"]} {icon} {variant} size={effSize} class={buttonClass}>
    {@render children?.()}
  </Button>
{/snippet}

<span
  bind:this={node}
  data-slot="input-group-button"
  data-variant={variant}
  style={`--ig-icon:${iconSize}px`}
  class="contents [&_svg]:size-[var(--ig-icon)] [&_svg]:shrink-0"
>
  {#if tooltip}
    <Tooltip content={tooltip} side={tooltipSide} child={tooltipTrigger} />
  {:else}
    <Button {...rest} type="button" disabled={isDisabled} aria-label={ariaLabel ?? rest["aria-label"]} {icon} {variant} size={effSize} class={buttonClass}>
      {@render children?.()}
    </Button>
  {/if}
</span>
