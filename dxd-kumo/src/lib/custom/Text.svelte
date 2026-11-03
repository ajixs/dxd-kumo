<script>
  import { cn } from '../../utils/cn.js';
  import { resolveVariant } from '../../utils/resolve-variant.js';
  import {
    KUMO_TEXT_DEFAULT_VARIANTS,
    isCopyVariant,
    resolveTextElement,
    resolveTextSizeClasses,
    KUMO_TEXT_VARIANTS,
  } from './text-variants.js';

  let {
    variant = KUMO_TEXT_DEFAULT_VARIANTS.variant,
    size = KUMO_TEXT_DEFAULT_VARIANTS.size,
    bold = false,
    truncate = false,
    as = undefined,
    children,
    class: className = '',
    ...rest
  } = $props();

  const isCopy = $derived(isCopyVariant(variant));
  // Paritas TS-level enforcement asli (bold?: never utk mono/heading,
  // as wajib utk heading deprecated): runtime warn ala Svelte.
  $effect.pre(() => {
    if (bold && !isCopy) console.warn('[kumo:text] prop bold hanya berlaku untuk varian copy; diabaikan.');
    if (variant?.startsWith?.('heading') && variant !== 'heading' && as === undefined)
      console.warn('[kumo:text] variant heading lama wajib prop as (h1-h6/span); default span dipakai.');
  });
  const Tag = $derived(resolveTextElement(variant, as));
  const textClass = $derived(
    cn(
      'text-kumo-default',
      resolveVariant(KUMO_TEXT_VARIANTS.variant, variant, KUMO_TEXT_DEFAULT_VARIANTS.variant).classes,
      resolveTextSizeClasses(variant, size),
      isCopy && bold ? 'font-medium' : '',
      truncate ? 'min-w-0 truncate' : '',
      className
    )
  );
</script>

<svelte:element
  this={Tag}
  data-kumo-component="Text"
  class={textClass}
  {...rest}
>
  {@render children?.()}
</svelte:element>
