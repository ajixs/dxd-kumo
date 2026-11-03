<script>
  import { getContext } from "svelte";
  import { cn } from "../../utils/cn.js";
  import { INPUT_GROUP_SIZE } from "./input-group-variants.js";

  let { className = "", children, ...rest } = $props();

  const ctx = getContext("input-group");
  const size = $derived(ctx?.size ?? "base");
  const tokens = $derived(INPUT_GROUP_SIZE[size]);
  const inputId = $derived(ctx?.inputId);
  const disabled = $derived(ctx?.disabled ?? false);
  const hasError = $derived(Boolean(ctx?.error));
</script>

<input
  id={inputId}
  disabled={disabled || rest.disabled}
  aria-invalid={hasError || rest["aria-invalid"]}
  {...rest}
  class={cn(
    "flex h-full min-w-0 grow items-center rounded-none border-0 bg-transparent font-sans",
    tokens.inputOuter,
    "text-ellipsis",
    "relative z-1 shadow-none ring-0! outline-none focus:ring-0! focus:outline-none",
    className,
  )}
/>
