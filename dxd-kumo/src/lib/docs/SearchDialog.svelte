<script>
  import { NAV_STATIC, NAV_COMPONENTS, NAV_CHARTS, NAV_BLOCKS, AVAILABLE_PAGES } from './nav-data.js';
  let { onClose, onNavigate } = $props();

  let query = $state('');
  let inputEl = $state(null);

  const ALL = [
    ...NAV_STATIC,
    ...NAV_COMPONENTS,
    ...NAV_CHARTS,
    ...NAV_BLOCKS
  ];

  const results = $derived.by(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL.slice(0, 12);
    return ALL.filter(
      (i) => i.label.toLowerCase().includes(q) || i.slug.includes(q)
    ).slice(0, 20);
  });

  function go(slug) {
    onNavigate?.(slug);
    onClose?.();
  }

  $effect(() => {
    inputEl?.focus();
  });

  function onKey(e) {
    if (e.key === 'Escape') onClose?.();
  }
</script>

<svelte:window onkeydown={onKey} />

<div class="overlay">
  <button type="button" class="backdrop" aria-label="Close search" onclick={() => onClose?.()}></button>
  <div class="dialog" role="dialog" aria-modal="true" aria-label="Search documentation">
    <input
      type="search"
      bind:this={inputEl}
      bind:value={query}
      placeholder="Search components, charts, blocks…"
      aria-label="Search documentation"
    />
    <ul>
      {#each results as item (item.slug)}
        <li>
          <button type="button" disabled={!AVAILABLE_PAGES.has(item.slug)} onclick={() => go(item.slug)}>
            <span class="label">{item.label}</span>
            {#if !AVAILABLE_PAGES.has(item.slug)}<span class="soon">soon</span>{/if}
            <span class="slug">{item.slug}</span>
          </button>
        </li>
      {/each}
      {#if results.length === 0}
        <li class="empty">Tidak ketemu — coba kata lain.</li>
      {/if}
    </ul>
  </div>
</div>

<style>
  .overlay {
    position: fixed; inset: 0; z-index: 100;
    display: flex; justify-content: center; align-items: flex-start;
    padding-top: 15vh;
  }
  .backdrop {
    position: absolute; inset: 0;
    border: 0; padding: 0;
    background: rgba(0, 0, 0, 0.4);
    cursor: default;
  }
  .dialog {
    position: relative;
    z-index: 1;
    width: min(560px, 90vw); max-height: 60vh; overflow-y: auto;
    background: var(--color-kumo-base);
    border: 1px solid var(--color-kumo-line); border-radius: 12px;
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.2);
  }
  .dialog input {
    width: 100%; box-sizing: border-box; padding: 14px 16px;
    border: none; border-bottom: 1px solid var(--color-kumo-hairline);
    background: transparent; color: var(--text-color-kumo-default);
    font-size: var(--text-lg); outline: none;
  }
  ul { list-style: none; margin: 0; padding: 8px; }
  .dialog button {
    display: flex; align-items: center; gap: 8px; width: 100%;
    background: none; border: none; cursor: pointer; text-align: left;
    padding: 8px 10px; border-radius: 6px;
    color: var(--text-color-kumo-default); font-size: var(--text-base);
  }
  .dialog button:hover { background: var(--color-kumo-fill); }
  .dialog button:disabled { opacity: 0.4; cursor: not-allowed; }
  .dialog button:disabled:hover { background: none; }
  .soon {
    font-size: 10px; text-transform: uppercase; letter-spacing: 0.04em;
    background: var(--color-kumo-fill); border-radius: 4px; padding: 1px 5px;
    color: var(--text-color-kumo-subtle);
  }
  .slug { margin-left: auto; font-size: var(--text-xs); color: var(--text-color-kumo-subtle); }
  .empty { padding: 16px; color: var(--text-color-kumo-subtle); font-size: var(--text-sm); }
</style>
