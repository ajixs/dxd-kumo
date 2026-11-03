<script>
  import { getContext } from "svelte";
  import { cn } from "../../utils/cn.js";
  import { INPUT_GROUP_SIZE } from "./input-group-variants.js";

  let { className = "", children } = $props();

  const ctx = getContext("input-group");
  const size = $derived(ctx?.size ?? "base");
  const tokens = $derived(INPUT_GROUP_SIZE[size]);
</script>

<div data-slot="input-group-suffix" class={cn("pointer-events-none flex min-w-0 grow items-center text-kumo-subtle select-none", tokens.fontSize, tokens.suffixPad, className)}>
  <span class="truncate">{@render children?.()}</span>
</div>
