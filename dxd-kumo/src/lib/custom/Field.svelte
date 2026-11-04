<script>
  import { setContext } from "svelte";
  import { cn } from '../../utils/cn.js';
  import Label from './Label.svelte';
  import { normalizeFieldError, uniqueId } from './field-variants.js';
  import { fieldVariants } from './field-variants.js';

  let {
    fieldId = undefined,
    children,
    label,
    required,
    labelTooltip,
    error,
    description,
    controlFirst = false,
    hideLabel = false,
    class: klass = '',
    className = '',
  } = $props();

  // ID stabil: dari prop (Input) atau buat sendiri.
  const autoId = uniqueId('field');
  const id = $derived(fieldId ?? autoId);
  function focusControl() {
    try { document.getElementById(id)?.focus(); } catch {}
  }

  const showOptional = $derived(required === false);
  const rendersNothing = (node) => node == null || typeof node === 'boolean' || node === '';
  const hasLabelContent = $derived(
    !rendersNothing(label) || showOptional || !rendersNothing(labelTooltip)
  );
  const normError = $derived(normalizeFieldError(error));
  // match: true/string tampil; false sembunyi (paritas FieldBase.Error match).
  const showError = $derived(normError && normError.match !== false);
  const errId = $derived(`${id}-error`);
  const descId = $derived(`${id}-desc`);
  const describedBy = $derived(showError ? errId : description ? descId : undefined);

  const fieldContext = {
    get id() { return id; },
    get describedBy() { return describedBy; },
    focusControl,
  };
  setContext("field", fieldContext);
</script>

{#if showError || hasLabelContent}
  <div class={cn(fieldVariants({ controlFirst }), klass, className)}>
    {#if hasLabelContent && !hideLabel}
      <Label htmlFor={id} showOptional={showOptional} tooltip={labelTooltip}>
        {#if typeof label === 'function'}
          {@render label()}
        {:else}
          {label}
        {/if}
      </Label>
    {/if}
    {@render children?.()}
    {#if showError}
      <p id={errId} class="text-sm leading-snug text-kumo-danger col-span-full select-none" role="alert">
        {normError.message}
      </p>
    {/if}
    {#if !showError && description}
      <p id={descId} class="text-sm leading-snug text-kumo-subtle col-span-full">
        {description}
      </p>
    {/if}
  </div>
{:else}
  {@render children?.()}
{/if}
