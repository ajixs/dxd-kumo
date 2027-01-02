<script>
  import { getContext } from "svelte";
  import { cn } from '../../utils/cn.js';
  import { normalizeFieldError, uniqueId } from './field-variants.js';
  import { inputVariants } from './input-variants.js';
  import Field from './Field.svelte';
  import InputControl from './InputControl.svelte';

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
    value = $bindable(),
    oninput = undefined,
    onValueChange = undefined,
    children,
    ...inputProps
  } = $props();

  // Stable ID for label association; forwarded to Field + input.
  const autoId = uniqueId('field');
  // When wrapped in a manual <Field> (without its own label), use the outer Field's ID.
  const outerField = getContext("field");
  const effId = $derived(id ?? outerField?.id ?? autoId);

  // Auto-apply error styling when error prop is truthy
  const variant = $derived(variantProp ?? (error ? 'error' : 'default'));

  // Dev warnings parity with input.tsx: variant="error" deprecation + accessible name.
  $effect(() => {
    if (!import.meta.env.DEV) return;
    if (variantProp === 'error') {
      console.warn(
        '[Kumo Input]: variant="error" is deprecated. ' +
          'Error styling is now automatically applied when the `error` prop is truthy. ' +
          'Simply remove the variant prop and pass an error message instead.'
      );
    }
    // An enclosing <Field label=…> gives the control a real <label for> too; not
    // knowing that here made the warning fire on the Field docs demos.
    const hasLabel = Boolean(label ?? outerField?.hasLabel);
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
  const required = $derived(inputProps.required);

  const inputClasses = $derived(cn(
    inputVariants({ size, variant, focusIndicator: true }),
    passwordManagerIgnore && 'keeper-ignore',
    klass,
    className,
  ));

  const pmAttrs = $derived(passwordManagerIgnore ? {
    "data-1p-ignore": "true",
    "data-bwignore": "true",
    "data-form-type": "other",
    "data-lpignore": "true",
  } : {});
  // A `<Input>{#snippet label()}…{/snippet}</Input>` snippet arrives as the `label`
  // prop itself (Svelte 5 named snippets), so no `children?.label` indirection.
</script>

{#if label || error || description}
  <Field fieldId={effId} label={label} required={required} labelTooltip={labelTooltip} description={description} error={normalizeFieldError(error)}>
    <InputControl id={effId} class={inputClasses} bind:value oninput={oninput} {onValueChange} {...pmAttrs} {...inputProps} />
  </Field>
{:else}
  <InputControl id={effId} class={inputClasses} bind:value oninput={oninput} {onValueChange} {...pmAttrs} {...inputProps} />
{/if}
