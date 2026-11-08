<script>
  // CommandPalettePanel — port dari upstream CommandPalette.Panel.
  // Container + Autocomplete.Root + keyboard/select state.
  //
  // Parity keyboard:
  // - ↑/↓ memindah highlight (via bits-ui, free)
  // - Enter → bridge: memanggil onClick item yang di-highlight (registry)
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
  // Bukan $state: hanya dibaca di event handler (Enter/Cmd+Enter), dan
  // $state(object) membuat proxy yang merusak identitas registry Map.
  let highlightedItem = undefined;
  let keyCounter = 0;
  const keyMap = new WeakMap();

  function keyFor(item) {
    if (item === null || item === undefined) return String(item);
    if (typeof item !== 'object') return String(item);
    // itemToStringValue boleh hanya mengerti grup (mis. (group) => group.label)
    // sehingga untuk item biasa bisa menghasilkan undefined — jangan sampai
    // semua item berbagi key "undefined" (semua ter-highlight sekaligus).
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
  // bits-ui 2.20 tidak punya API publik untuk set highlight programmatically;
  // path publik yang tersedia: keydown ArrowDown saat belum ada item yang
  // ter-highlight akan meng-highlight kandidat pertama (select.svelte.js,
  // handler ARROW_DOWN). Dispatch sintetis saat konten mount / hasil berubah
  // memberi parity "Enter langsung memilih item pertama" tanpa internal API.
  let containerEl = $state(null);
  let autoHighlightTimer = undefined;
  $effect(() => {
    // Trigger saat hasil berubah: value (query) atau items.
    void value;
    void items;
    // Jalankan setelah DOM update.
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
