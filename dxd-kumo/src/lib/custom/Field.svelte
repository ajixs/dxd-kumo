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
  } = $props();

  // Stable ID: from the (Input) prop or self-generated.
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
  const errId = $derived(`${id}-error`);
  const descId = $derived(`${id}-description`);
  let root = $state();
  let validityMatches = $state(false);

  function updateValidityMatch() {
    const match = normError?.match;
    if (typeof match === 'boolean') {
      validityMatches = match;
      return;
    }

    const control = root?.querySelector('input, select, textarea');
    validityMatches = Boolean(control?.validity?.[match]);
  }

  $effect(() => {
    updateValidityMatch();
  });

  const showError = $derived(Boolean(normError && validityMatches));
  const hasError = $derived(Boolean(normError));
  const hasDescription = $derived(!rendersNothing(description));
  const describedBy = $derived(
    showError ? errId : !hasError && hasDescription ? descId : undefined
  );

  const fieldContext = {
    get id() { return id; },
    get descriptionId() { return descId; },
    get errorId() { return errId; },
    get describedBy() { return describedBy; },
    get hasLabel() { return hasLabelContent && !hideLabel; },
    focusControl,
  };
  setContext("field", fieldContext);
</script>

<div
  bind:this={root}
  data-kumo-component="Field"
  class={cn(fieldVariants({ controlFirst }), klass)}
  oninput={updateValidityMatch}
  onchange={updateValidityMatch}
  oninvalidcapture={updateValidityMatch}
>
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
    <p id={errId} class="text-sm leading-snug text-kumo-danger col-span-full basis-full w-0 min-w-full" role="alert">
      {#if typeof normError.message === 'function'}
        {@render normError.message()}
      {:else}
        {normError.message}
      {/if}
    </p>
  {/if}
  {#if !hasError && hasDescription}
    <p id={descId} class="text-sm leading-snug text-kumo-subtle col-span-full basis-full w-0 min-w-full">
      {#if typeof description === 'function'}
        {@render description()}
      {:else}
        {description}
      {/if}
    </p>
  {/if}
</div>
