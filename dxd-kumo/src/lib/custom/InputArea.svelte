<script>
  import { cn } from '../../utils/cn.js';
  import { getContext } from "svelte";
  import { normalizeFieldError, uniqueId } from './field-variants.js';
  import { inputVariants } from './input-variants.js';
  import Field from './Field.svelte';
  import InputAreaControl from './InputAreaControl.svelte';

  let {
    class: klass = '',
    className = '',
    size = 'base',
    variant: variantProp,
    label,
    labelTooltip,
    description,
    error,
    autoResize = false,
    minRows = 1,
    maxRows = undefined,
    rows = undefined,
    id = undefined,
    value = $bindable(),
    oninput = undefined,
    onValueChange = undefined,
    children,
    ...rest
  } = $props();

  const autoId = uniqueId('field');
  const outerField = getContext("field");
  const effId = $derived(id ?? outerField?.id ?? autoId);

  $effect(() => {
    if (!import.meta.env.DEV) return;
    if (variantProp === 'error') {
      console.warn('[Kumo InputArea]: variant="error" is deprecated. Error styling is now automatically applied when the `error` prop is truthy.');
    }
  });
  const variant = $derived(variantProp ?? (error ? 'error' : 'default'));
  const required = $derived(rest.required);

  const areaClasses = $derived(cn(
    inputVariants({ size, variant, focusIndicator: true }),
    'h-auto py-2',
    autoResize && 'field-sizing-content w-full resize-none scroll-pb-2 [scrollbar-width:thin] [scrollbar-color:var(--color-kumo-line)_transparent] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar]:bg-transparent [&::-webkit-scrollbar-corner]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-kumo-line [&::-webkit-scrollbar-track]:my-2',
    klass,
    className,
  ));
</script>

{#if label || error || description}
  <Field fieldId={effId} {label} {required} {labelTooltip} {description} error={normalizeFieldError(error)}>
    <InputAreaControl id={effId} class={areaClasses} bind:value oninput={oninput} {onValueChange} {autoResize} {minRows} {maxRows} {rows} {...rest} />
  </Field>
{:else}
  <InputAreaControl id={effId} class={areaClasses} bind:value oninput={oninput} {onValueChange} {autoResize} {minRows} {maxRows} {rows} {...rest} />
{/if}
