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
