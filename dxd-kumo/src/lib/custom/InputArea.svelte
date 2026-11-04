<script>
  import { cn } from '../../utils/cn.js';
  import { getContext } from "svelte";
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
    autoResize = false,
    minRows = 1,
    maxRows = undefined,
    rows = undefined,
    id = undefined,
    value = undefined,
    oninput = undefined,
    onValueChange = undefined,
    children,
    ...rest
  } = $props();

  const autoId = uniqueId('field');
  const outerField = getContext("field");
  const effId = $derived(id ?? outerField?.id ?? autoId);

  $effect(() => {
    if (variantProp === 'error') {
      console.warn('[Kumo InputArea]: variant="error" is deprecated. Error styling is now automatically applied when the `error` prop is truthy.');
    }
  });
  const variant = $derived(variantProp ?? (error ? 'error' : 'default'));
  const required = $derived(rest.required);

  function parsePx(v) {
    const n = Number.parseFloat(v);
    return Number.isNaN(n) ? 0 : n;
  }

  function doResize(node) {
    if (!autoResize || !node || typeof window === 'undefined') return;
    const style = window.getComputedStyle(node);
    const borders = parsePx(style.borderTopWidth) + parsePx(style.borderBottomWidth);
    const padding = parsePx(style.paddingTop) + parsePx(style.paddingBottom);
    const isBorderBox = style.boxSizing === 'border-box';
    node.style.height = 'auto';
    let height = isBorderBox ? node.scrollHeight + borders : node.scrollHeight - padding;
    const fontSize = parsePx(style.fontSize);
    let lineHeight = parsePx(style.lineHeight);
    if (!lineHeight && fontSize) lineHeight = fontSize * 1.2;
    if (minRows > 0 && lineHeight) {
      const minH = isBorderBox ? minRows * lineHeight + padding + borders : minRows * lineHeight;
      height = Math.max(height, minH);
    }
    if (maxRows > 0 && lineHeight) {
      const maxH = isBorderBox ? maxRows * lineHeight + padding + borders : maxRows * lineHeight;
      height = Math.min(height, maxH);
      node.style.overflowY = node.scrollHeight > maxH ? 'auto' : 'hidden';
    } else {
      node.style.overflowY = 'hidden';
    }
    node.style.height = `${height}px`;
  }

  // Action: auto-resize + ikuti perubahan container (rewrap).
  function autoresize(node) {
    if (!autoResize) return {};
    doResize(node);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => doResize(node)) : null;
    ro?.observe(node.parentElement ?? node);
    return { destroy() { ro?.disconnect(); } };
  }

  function handleInput(e) {
    oninput?.(e);
    onValueChange?.(e.target.value);
    if (value === undefined) doResize(e.target);
  }

  // Controlled: ukur ulang tiap value berubah.
  $effect(() => {
    if (autoResize && value !== undefined) {
      const node = typeof document !== 'undefined' ? document.getElementById(effId) : null;
      if (node) doResize(node);
    }
  });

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
    <textarea
      id={effId}
      class={areaClasses}
      aria-describedby={outerField?.describedBy}
      rows={autoResize ? minRows : rows}
      {value}
      oninput={handleInput}
      use:autoresize
      {...rest}
    ></textarea>
  </Field>
{:else}
  <textarea
    id={effId}
    class={areaClasses}
    rows={autoResize ? minRows : rows}
    {value}
    oninput={handleInput}
    use:autoresize
    {...rest}
  ></textarea>
{/if}
