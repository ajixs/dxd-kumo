<script>
  import { cn } from '../../utils/cn.js';
  import Label from './Label.svelte';
  import { normalizeFieldError, uniqueId } from './field-variants.js';
  import { fieldVariants } from './field-variants.js';

  let {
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

  let id = $state('');
  $effect(() => {
    id = uniqueId('field');
  });

  const showOptional = required === false;
  const rendersNothing = (node) => node == null || typeof node === 'boolean' || node === '';
  const hasLabelContent = !rendersNothing(label) || showOptional || !rendersNothing(labelTooltip);
  const hasError = !!normalizeFieldError(error);
</script>

{#if hasError || hasLabelContent}
  <div class={cn(fieldVariants({ controlFirst }), klass, className)}>
    {#if hasLabelContent && !hideLabel}
      <Label for={id} showOptional={showOptional} tooltip={labelTooltip} asContent>
        {label}
      </Label>
    {/if}
    {@render children?.()}
    {#if hasError}
      <p class="text-sm leading-snug text-kumo-danger col-span-full" role="alert">
        {normalizeFieldError(error).message}
      </p>
    {/if}
    {#if !hasError && description}
      <p class="text-sm leading-snug text-kumo-subtle col-span-full">
        {description}
      </p>
    {/if}
  </div>
{:else}
  {@render children?.()}
{/if}
