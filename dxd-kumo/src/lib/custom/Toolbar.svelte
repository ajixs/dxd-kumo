<script>
  // Toolbar root — 1:1 port of upstream packages/kumo/src/components/toolbar/toolbar.tsx
  // (Root component). Upstream renders @base-ui/react/toolbar Toolbar.Root,
  // which contributes role="toolbar" plus roving arrow-key focus. The Svelte
  // port keeps the same DOM contract but drives the roving order from the
  // rendered DOM: Svelte cannot introspect the children snippet the way React
  // clones element trees, so each direct child contributes its focusable
  // control (the child itself, or its first focusable descendant such as an
  // InputGroup's <input> or a Select trigger).
  import { setContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import {
    KUMO_TOOLBAR_VARIANTS,
    KUMO_TOOLBAR_DEFAULT_VARIANTS,
  } from './toolbar-variants.js';

  let {
    children,
    class: className = '',
    size = KUMO_TOOLBAR_DEFAULT_VARIANTS.size,
    ...rest
  } = $props();

  setContext('toolbar', {
    get size() {
      return size;
    },
  });

  // Elements that can hold toolbar focus, mirroring what Toolbar.Button /
  // Toolbar.Link / Toolbar.Input / Toolbar.InputGroup render upstream.
  const FOCUSABLE =
    'button:not([disabled]), a[href], input, [role="combobox"], [tabindex]:not([tabindex="-1"])';

  function itemElements(root) {
    return Array.from(root.children)
      .map((child) =>
        child.matches?.(FOCUSABLE) ? child : child.querySelector?.(FOCUSABLE),
      )
      .filter(Boolean);
  }

  // Arrow keys move focus only when a text caret is already at the relevant
  // boundary (upstream Toolbar.Input behavior: "toolbar focus moves only when
  // the caret is already at the relevant text boundary").
  function caretAtBoundary(el, key) {
    if (!el || el.tagName !== 'INPUT') return true;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    if (start !== end) return false;
    return key === 'ArrowRight' ? end >= el.value.length : start <= 0;
  }

  function attachToolbar(root) {
    let current = 0;

    const items = () => itemElements(root);
    const sync = () => {
      const els = items();
      if (!els.length) return;
      if (current >= els.length) current = els.length - 1;
      els.forEach((el, i) => {
        el.tabIndex = i === current ? 0 : -1;
      });
    };

    const onFocusIn = (event) => {
      const i = items().findIndex(
        (el) => el === event.target || el.contains(event.target),
      );
      if (i >= 0) {
        current = i;
        sync();
      }
    };

    const onKeydown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const els = items();
      if (!els.length) return;

      let next = -1;
      switch (event.key) {
        case 'ArrowRight': {
          if (!caretAtBoundary(document.activeElement, 'ArrowRight')) return;
          next = (current + 1) % els.length;
          break;
        }
        case 'ArrowLeft': {
          if (!caretAtBoundary(document.activeElement, 'ArrowLeft')) return;
          next = (current - 1 + els.length) % els.length;
          break;
        }
        case 'Home':
          next = 0;
          break;
        case 'End':
          next = els.length - 1;
          break;
        default:
          return;
      }

      event.preventDefault();
      current = next;
      sync();
      els[current].focus();
    };

    root.addEventListener('focusin', onFocusIn);
    root.addEventListener('keydown', onKeydown);
    sync();

    let observer;
    if (typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver(sync);
      observer.observe(root, { childList: true, subtree: true });
    }

    return () => {
      observer?.disconnect();
      root.removeEventListener('focusin', onFocusIn);
      root.removeEventListener('keydown', onKeydown);
    };
  }
</script>

<div
  role="toolbar"
  aria-orientation="horizontal"
  data-kumo-component="Toolbar"
  class={cn(
    'inline-flex w-fit items-stretch rounded-lg bg-kumo-control shadow-xs ring ring-kumo-line',
    "[&>*:first-child]:rounded-l-lg [&>*:not([aria-hidden='true']):not([type='hidden']):not(:has(~_:not([aria-hidden='true']):not([type='hidden'])))]:rounded-r-lg",
    '[&>*_[data-kumo-toolbar-input]:focus]:rounded-[inherit]',
    "[&>*:not([aria-hidden='true']):not(:first-child)]:border-l [&>*:not([aria-hidden='true']):not(:first-child)]:border-kumo-line",
    KUMO_TOOLBAR_VARIANTS.size[size].classes,
    className,
  )}
  {@attach attachToolbar}
  {...rest}
>
  {@render children?.()}
</div>
