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
    focusControl,
  };
  setContext("field", fieldContext);
</script>

{#if hasError || hasDescription || hasLabelContent}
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
      <p id={errId} class="text-sm leading-snug text-kumo-danger col-span-full select-none" role="alert">
        {#if typeof normError.message === 'function'}
          {@render normError.message()}
        {:else}
          {normError.message}
        {/if}
      </p>
    {/if}
    {#if !hasError && hasDescription}
      <p id={descId} class="text-sm leading-snug text-kumo-subtle col-span-full">
        {#if typeof description === 'function'}
          {@render description()}
        {:else}
          {description}
        {/if}
      </p>
    {/if}
  </div>
{:else}
  {@render children?.()}
{/if}
