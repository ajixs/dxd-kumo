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
    const rawLineHeight = style.lineHeight;
    const lineHeight = rawLineHeight === 'normal' || rawLineHeight === ''
      ? fontSize * 1.2
      : rawLineHeight.endsWith('px') ? parsePx(rawLineHeight) : parsePx(rawLineHeight) * fontSize;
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
  function autoresize(node, enabled) {
    if (!enabled) {
      node.style.height = '';
      node.style.overflowY = '';
      return {};
    }
    doResize(node);
    let lastWidth = node.clientWidth;
    let ro = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          if (node.clientWidth !== lastWidth) {
            lastWidth = node.clientWidth;
            doResize(node);
          }
        })
      : null;
    ro?.observe(node);
    return {
      update(nextEnabled) {
        if (!nextEnabled) { ro?.disconnect(); ro = null; node.style.height = ''; node.style.overflowY = ''; return; }
        if (!ro) { ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => { if (node.clientWidth !== lastWidth) { lastWidth = node.clientWidth; doResize(node); } }) : null; ro?.observe(node); }
        doResize(node);
      },
      destroy() { ro?.disconnect(); node.style.height = ''; node.style.overflowY = ''; }
    };
  }

  function handleInput(e) {
    const target = e.currentTarget;
    oninput?.(e);
    value = target.value;
    onValueChange?.(target.value);
    if (autoResize) doResize(target);
  }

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
      aria-describedby={outerField?.describedBy ?? (error ? `${effId}-error` : description ? `${effId}-description` : undefined)}
      rows={autoResize ? minRows : rows}
      {value}
      oninput={handleInput}
      use:autoresize={autoResize}
      {...rest}
    ></textarea>
  </Field>
{:else}
  <textarea
    id={effId}
    class={areaClasses}
    aria-describedby={outerField?.describedBy ?? (error ? `${effId}-error` : description ? `${effId}-description` : undefined)}
    rows={autoResize ? minRows : rows}
    {value}
    oninput={handleInput}
    use:autoresize={autoResize}
    {...rest}
  ></textarea>
{/if}
