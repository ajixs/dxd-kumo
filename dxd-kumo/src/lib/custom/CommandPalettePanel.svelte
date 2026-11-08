<script>
  // CommandPalettePanel — port of upstream CommandPalette.Panel.
  // Container + Autocomplete.Root + keyboard/select state.
  //
  // Parity keyboard:
  // - ↑/↓ memindah highlight (via bits-ui, free)
  // - Enter → bridge: calls the highlighted item's onClick (registry)
  // - Cmd/Ctrl+Enter → onSelect(item, { newTab: true })
  // - Per-item highlight dilacak via onHighlight/onUnhighlight (bits-ui Item)
  //   dan diteruskan ke onItemHighlighted consumer (index best-effort).
  import { setContext, getContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import Autocomplete from './Autocomplete.svelte';

  let {
    children,
    items = [],
    value = undefined,
    onValueChange = undefined,
    onItemHighlighted = undefined,
    itemToStringValue = undefined,
    filter = undefined,
    open = true,
    className = '',
    class: klass = '',
    onSelect = undefined,
    getSelectableItems = undefined,
  } = $props();

  // Default filter upstream CommandPalette: () => true (consumer memfilter sendiri).
  const effectiveFilter = $derived(filter ?? (() => true));

  // ---- registry highlighted-item selection (bridge §3.5) ----
  // Insertion-ordered Map: item value → { onClick }.
  const registry = new Map();
  // Not $state: only read in event handlers (Enter/Cmd+Enter), and
  // $state(object) creates a proxy that breaks Map identity for the registry.
  let highlightedItem = undefined;
  let keyCounter = 0;
  const keyMap = new WeakMap();

  function keyFor(item) {
    if (item === null || item === undefined) return String(item);
    if (typeof item !== 'object') return String(item);
    // itemToStringValue may only understand groups (e.g. (group) => group.label)
    // and can yield undefined for regular items — don't let
    // all items share the "undefined" key (all highlighted at once).
    const s = itemToStringValue ? String(itemToStringValue(item)) : '';
    if (s && s !== 'undefined' && s !== 'null') return s;
    if (!keyMap.has(item)) keyMap.set(item, `kumo-cp-item-${++keyCounter}`);
    return keyMap.get(item);
  }

  function indexOfItem(item) {
    let i = 0;
    for (const key of registry.keys()) {
      if (key === item) return i;
      i += 1;
    }
    return -1;
  }

  function registerItem(item, entry) {
    registry.set(item, entry);
  }

  function unregisterItem(item) {
    registry.delete(item);
  }

  function handleHighlight(item) {
    highlightedItem = item;
    if (onItemHighlighted) {
      onItemHighlighted(item, {
        reason: 'highlight',
        event: new Event('highlight'),
        index: indexOfItem(item),
      });
    }
  }

  function handleUnhighlight(item) {
    if (highlightedItem === item) {
      highlightedItem = undefined;
      if (onItemHighlighted) {
        onItemHighlighted(undefined, {
          reason: 'unhighlight',
          event: new Event('unhighlight'),
          index: -1,
        });
      }
    }
  }

  function handleInputKeyDown(e) {
    const isEnter = e.key === 'Enter';
    const withModifier = e.metaKey || e.ctrlKey;

    if (!isEnter) return;

    if (withModifier && onSelect) {
      // Cmd/Ctrl+Enter → new tab selection (§3.4).
      const item = highlightedItem;
      if (item !== undefined && item !== null) {
        e.preventDefault();
        e.stopPropagation?.();
        onSelect(item, { newTab: true });
      }
      return;
    }

    if (!withModifier) {
      // Enter → bridge: panggil onClick item highlighted (§3.5).
      const item = highlightedItem;
      const entry = item === undefined || item === null ? undefined : registry.get(item);
      if (entry) {
        e.preventDefault();
        e.stopPropagation?.();
        entry.onClick({ metaKey: false, ctrlKey: false, preventDefault() {}, stopPropagation() {} });
      }
    }
  }

  const panelCtx = {
    onInputKeyDown: handleInputKeyDown,
    registerItem,
    unregisterItem,
    onHighlight: handleHighlight,
    onUnhighlight: handleUnhighlight,
    keyFor,
  };
  setContext('kumo-command-palette-panel', panelCtx);

  const acProps = $derived.by(() => {
    const p = {
      items,
      value,
      onValueChange,
      filter: effectiveFilter,
    };
    return p;
  });

  // ---- auto-highlight item pertama (parity upstream autoHighlight="always") ----
  // bits-ui 2.20 has no public API to set the highlight programmatically;
  // the available public path: an ArrowDown keydown when no item is
  // highlighted highlights the first candidate (select.svelte.js,
  // ARROW_DOWN handler). A synthetic dispatch when the content mounts / results change
  // gives "Enter immediately selects the first item" parity without internal APIs.
  let containerEl = $state(null);
  let autoHighlightTimer = undefined;
  $effect(() => {
    // Trigger when results change: value (query) or items.
    void value;
    void items;
    // Run after the DOM updates.
    queueMicrotask(autoHighlightFirst);
  });

  function autoHighlightFirst() {
    clearTimeout(autoHighlightTimer);
    autoHighlightTimer = setTimeout(() => {
      if (!containerEl) return;
      if (containerEl.querySelector('[data-highlighted]')) return;
      if (!containerEl.querySelector('[role="option"]')) return;
      const inputNode = containerEl.querySelector('input[role="combobox"]');
      if (!inputNode) return;
      inputNode.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true })
      );
    });
  }
</script>

<div
  bind:this={containerEl}
  class={cn('flex max-h-[60vh] flex-col overflow-hidden rounded-lg bg-kumo-elevated', className, klass)}
  data-kumo-component="CommandPalette"
  data-kumo-part="container"
>
  <Autocomplete {...acProps} {open}>
    <BitsCombobox.ContentStatic class="flex min-h-0 flex-1 flex-col">
      {@render children?.()}
    </BitsCombobox.ContentStatic>
  </Autocomplete>
</div>
