<script>
  import { cn } from '../../utils/cn.js';
  import { normalizeFieldError } from './field-variants.js';
  import { inputVariants } from './input-variants.js';
  import Field from './Field.svelte';

  let {
    class: klass = '',
    size = 'base',
    variant: variantProp,
    label,
    labelTooltip,
    description,
    error,
    passwordManagerIgnore = false,
    ...inputProps
  } = $props();

  // Auto-apply error styling when error prop is truthy
  const variant = variantProp ?? (error ? 'error' : 'default');

  // Extract required from inputProps to pass to Field for label decoration
  const { required } = inputProps;

  const inputClasses = cn(
    inputVariants({ size, variant, focusIndicator: true }),
    passwordManagerIgnore && 'keeper-ignore',
    klass,
  );
</script>

{#if label || error || description}
  <Field label={label} required={required} labelTooltip={labelTooltip} description={description} error={normalizeFieldError(error)}>
    <input class={inputClasses} {...inputProps} />
  </Field>
{:else}
  <input class={inputClasses} {...inputProps} />
{/if}
