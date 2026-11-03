<script>
  import { cn } from '../../utils/cn.js';
  import { normalizeFieldError, uniqueId } from './field-variants.js';
  import { inputVariants } from './input-variants.js';
  import Field from './Field.svelte';

  let {
    class: klass = '',
    className = '',
    size = 'base',
    variant: variantProp,
    label,
    labelTooltip,
    description,
    error,
    passwordManagerIgnore = false,
    id = undefined,
    ...inputProps
  } = $props();

  // ID stabil untuk asosiasi label; diteruskan ke Field + input.
  const autoId = uniqueId('field');
  const effId = $derived(id ?? autoId);

  // Auto-apply error styling when error prop is truthy
  const variant = variantProp ?? (error ? 'error' : 'default');

  // Extract required from inputProps to pass to Field for label decoration
  const { required } = inputProps;

  const inputClasses = cn(
    inputVariants({ size, variant, focusIndicator: true }),
    passwordManagerIgnore && 'keeper-ignore',
    klass,
    className,
  );

  const pmAttrs = $derived(passwordManagerIgnore ? {
    "data-1p-ignore": "",
    "data-bwignore": "",
    "data-form-type": "other",
    "data-lpignore": "",
  } : {});
</script>

{#if label || error || description}
  <Field fieldId={effId} label={label} required={required} labelTooltip={labelTooltip} description={description} error={normalizeFieldError(error)}>
    <input id={effId} class={inputClasses} {...pmAttrs} {...inputProps} />
  </Field>
{:else}
  <input id={effId} class={inputClasses} {...pmAttrs} {...inputProps} />
{/if}
