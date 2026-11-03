<script>
import { setContext } from "svelte";
import { cn } from "../../utils/cn.js";
import { inputVariants } from "./input-variants.js";
import { INPUT_GROUP_HAS_CLASSES } from "./input-group-variants.js";
import Field from "./Field.svelte";

let {
  size = "base",
  children,
  className = "",
  disabled = false,
  label = null,
  description = null,
  error = null,
  required = undefined,
  labelTooltip = null,
} = $props();

const inputId = `ig-${Math.random().toString(36).slice(2, 9)}`;

setContext("input-group", {
  get size() { return size; },
  get disabled() { return disabled; },
  get error() { return error; },
  get inputId() { return inputId; },
});

const containerClass = $derived(
  cn(
    "relative w-full cursor-text",
    inputVariants({ size }),
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
    "overflow-hidden",
    "focus-within:ring-[1.5px] focus-within:ring-kumo-focus/50",
    "has-[input[aria-invalid=true]]:ring-kumo-danger",
    "px-0",
    "flex items-center gap-0",
    "has-[[data-slot=input-group-suffix]]:[&_input]:[field-sizing:content]",
    "has-[[data-slot=input-group-suffix]]:[&_input]:max-w-full",
    "has-[[data-slot=input-group-suffix]]:[&_input]:grow-0",
    "has-[[data-slot=input-group-suffix]]:[&_input]:pr-0",
    INPUT_GROUP_HAS_CLASSES[size] ?? "",
    "!mb-0",
    className,
  ),
);
</script>

{#if label}
  <Field {label} {description} {error} {required} {labelTooltip}>
    <div data-slot="input-group" data-disabled={disabled ? "" : undefined} class={containerClass} role="group">
      <label for={inputId} class="absolute inset-0 z-0 mb-0! cursor-text" aria-hidden="true"></label>
      {@render children?.()}
    </div>
  </Field>
{:else}
  <label data-slot="input-group" data-disabled={disabled ? "" : undefined} class={containerClass + " mb-0!"} role="group">
    {@render children?.()}
  </label>
{/if}
