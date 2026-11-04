<script>
  import { getContext } from "svelte";
  import { cn } from "../../utils/cn.js";
  import { INPUT_GROUP_SIZE } from "./input-group-variants.js";

  let { class: klass = "", children, ...rest } = $props();

  const ctx = getContext("input-group");
  const size = $derived(ctx?.size ?? "base");
  const tokens = $derived(INPUT_GROUP_SIZE[size]);
  const inputId = $derived(ctx?.inputId);
  const disabled = $derived(ctx?.disabled ?? false);
  const hasError = $derived(Boolean(ctx?.error));
  const describedBy = $derived(ctx?.describedBy);

  // Individual mode: the input owns its border instead of sharing the group ring.
  const isIndividual = $derived(ctx?.focusMode === "individual");
</script>

<input
  id={inputId}
  data-slot="input-group-input"
  disabled={disabled || rest.disabled}
  aria-invalid={hasError || rest["aria-invalid"]}
  aria-describedby={describedBy ?? rest["aria-describedby"]}
  {...rest}
  class={cn(
    "flex h-full min-w-0 grow items-center rounded-none border-0 bg-transparent font-sans",
    tokens.inputOuter,
    "text-ellipsis",
    isIndividual
      ? "relative ring-0 focus:ring-0 border border-kumo-line first:rounded-l-[inherit] last:rounded-r-[inherit] not-first:-ml-px hover:z-1 hover:border-kumo-line focus:z-2 focus:border-kumo-focus/50"
      : "relative z-1 shadow-none ring-0! outline-none focus:ring-0! focus:outline-none",
    klass
  )}
/>
