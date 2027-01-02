<script>
  import { getContext } from "svelte";

  let {
    value = $bindable(),
    oninput = undefined,
    onValueChange = undefined,
    autoResize = false,
    minRows = 1,
    maxRows = undefined,
    rows = undefined,
    ...rest
  } = $props();

  // aria-describedby comes from the enclosing Field context (if any), so it
  // only references ids Field actually renders (showError / hasDescription)
  // instead of the mere presence of the error/description props.
  const field = getContext("field");
  const describedBy = $derived(field?.describedBy);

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

  // The textarea node, for the value-driven re-measure below.
  let ta = $state(null);

  // Re-measure after a programmatic value change too (draft load, reset, parent
  // state). The action only resizes on typing, mount, and width changes; without
  // this the textarea kept its old height when the parent replaced `value`.
  $effect(() => {
    void value;
    void minRows;
    void maxRows;
    if (autoResize && ta) doResize(ta);
  });

  // Action: auto-resize + follow container changes (rewrap).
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
</script>

<textarea
  bind:this={ta}
  aria-describedby={describedBy}
  rows={autoResize ? minRows : rows}
  {value}
  oninput={handleInput}
  use:autoresize={autoResize}
  {...rest}
></textarea>
