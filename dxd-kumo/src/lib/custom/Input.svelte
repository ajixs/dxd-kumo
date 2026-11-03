<script>
  import { getContext } from "svelte";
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
    value = undefined,
    oninput = undefined,
    onValueChange = undefined,
    children,
    ...inputProps
  } = $props();

  // ID stabil untuk asosiasi label; diteruskan ke Field + input.
  const autoId = uniqueId('field');
  // Bila dibungkus <Field> manual (tanpa label sendiri), pakai ID Field luar.
  const outerFieldId = getContext("field-id");
  const outerField = getContext("field");
  const effId = $derived(id ?? outerFieldId ?? autoId);

  // Auto-apply error styling when error prop is truthy
  const variant = variantProp ?? (error ? 'error' : 'default');

  // Dev warnings paritas input.tsx: depresiasi variant="error" + accessible name.
  $effect(() => {
    if (!import.meta.env.DEV) return;
    if (variantProp === 'error') {
      console.warn(
        '[Kumo Input]: variant="error" is deprecated. ' +
          'Error styling is now automatically applied when the `error` prop is truthy. ' +
          'Simply remove the variant prop and pass an error message instead.'
      );
    }
    const hasLabel = Boolean(label ?? children?.label);
    const hasAria = Boolean(inputProps['aria-label'] ?? inputProps['aria-labelledby']);
    if (!hasLabel && !hasAria) {
      console.warn(
        "[Kumo Input]: Input must have an accessible name. Provide either:\n" +
          "  - label prop: <Input label='Email' />\n" +
          "  - aria-label: <Input aria-label='Email address' />\n" +
          "  - aria-labelledby for custom label association"
      );
    }
  });

  // Extract required from inputProps to pass to Field for label decoration
  const { required } = inputProps;

  const inputClasses = cn(
    inputVariants({ size, variant, focusIndicator: true }),
    passwordManagerIgnore && 'keeper-ignore',
    klass,
    className,
  );

  const pmAttrs = $derived(passwordManagerIgnore ? {
    "data-1p-ignore": "true",
    "data-bwignore": "true",
    "data-form-type": "other",
    "data-lpignore": "true",
  } : {});
  // Snippet label via children: <Input>{#snippet label()}...{/snippet}</Input>
  const labelSnippet = $derived(children?.label);
  const effLabel = $derived(label ?? labelSnippet);
</script>

{#if effLabel || error || description}
  <Field fieldId={effId} label={effLabel} required={required} labelTooltip={labelTooltip} description={description} error={normalizeFieldError(error)}>
    <input id={effId} class={inputClasses} aria-describedby={outerField?.describedBy} value={value} oninput={(e) => { oninput?.(e); onValueChange?.(e.target.value); }} {...pmAttrs} {...inputProps} />
  </Field>
{:else}
  <input id={effId} class={inputClasses} aria-describedby={outerField?.describedBy} value={value} oninput={(e) => { oninput?.(e); onValueChange?.(e.target.value); }} {...pmAttrs} {...inputProps} />
{/if}
