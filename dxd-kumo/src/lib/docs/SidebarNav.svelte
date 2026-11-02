<script>
  import { onMount } from 'svelte';
  import { NAV_STATIC, NAV_COMPONENTS, NAV_CHARTS, NAV_BLOCKS } from './nav-data.js';
  let { current = 'loader', onNavigate, onSearch } = $props();

  let navEl = $state(null);

  // Grup collapsible — Components terbuka default, sisanya tertutup.
  let open = $state({ components: true, charts: false, blocks: false });
  let query = $state('');

  const GROUPS = [
    { key: 'components', title: 'Components', items: NAV_COMPONENTS },
    { key: 'charts', title: 'Charts', items: NAV_CHARTS },
    { key: 'blocks', title: 'Blocks', items: NAV_BLOCKS }
  ];

  // Slug yang halamannya sudah ada (sisanya disabled sampai di-port).
  const AVAILABLE = new Set(['loader', 'tooltip', 'button']);
  function isAvailable(slug) {
    return AVAILABLE.has(slug);
  }

  function matches(item) {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return item.label.toLowerCase().includes(q) || item.slug.includes(q);
  }

  function go(slug) {
    onNavigate?.(slug);
  }

  // Scroll persist via sessionStorage.
  function saveScroll(e) {
    try { sessionStorage.setItem('kumo-nav-scroll', String(e.currentTarget.scrollTop)); } catch {}
  }
  onMount(() => {
    try {
      const v = sessionStorage.getItem('kumo-nav-scroll');
      if (v && navEl) navEl.scrollTop = Number(v);
    } catch {}
  });
</script>

<nav class="sidenav" bind:this={navEl} onscroll={saveScroll}>
  <div class="brand">
    <span class="brand-mark">⬢</span>
    <span class="brand-name">Kumo Svelte</span>
  </div>

  <button type="button" class="search-btn" onclick={() => onSearch?.()}>
    <span class="search-icon">⌕</span>
    <span class="search-text">Search…</span>
    <kbd>⌘K</kbd>
  </button>

  <div class="nav-group">
    <ul>
      {#each NAV_STATIC.filter(matches) as item}
        <li>
          <button
            type="button"
            class="nav-link"
            class:active={current === item.slug}
            disabled={!isAvailable(item.slug)}
            title={isAvailable(item.slug) ? item.label : item.label + ' (belum di-port)'}
            onclick={() => go(item.slug)}
          >
            {item.label}
          </button>
        </li>
      {/each}
    </ul>
  </div>

  <hr class="nav-divider" />

  {#each GROUPS as group}
    <div class="nav-group">
      <button
        type="button"
        class="nav-collapse"
        aria-expanded={open[group.key]}
        onclick={() => (open[group.key] = !open[group.key])}
      >
        <span class="chev" class:open={open[group.key]}>▸</span>
        {group.title}
        <span class="nav-count">{group.items.length}</span>
      </button>
      {#if open[group.key] || query.trim()}
        <ul>
          {#each group.items.filter(matches) as item}
            <li>
              <button
                type="button"
                class="nav-link"
                class:active={current === item.slug}
                disabled={!isAvailable(item.slug)}
                title={isAvailable(item.slug) ? item.label : item.label + ' (belum di-port)'}
                onclick={() => go(item.slug)}
              >
                {item.label}
              </button>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  {/each}

  <div class="nav-filter">
    <input
      type="search"
      placeholder="Filter…"
      bind:value={query}
      aria-label="Filter navigation"
    />
  </div>
</nav>

<style>
  .sidenav {
    width: 240px;
    flex-shrink: 0;
    border-right: 1px solid var(--color-kumo-hairline);
    padding: 16px 12px;
    height: 100vh;
    position: sticky;
    top: 0;
    overflow-y: auto;
    background: var(--color-kumo-base);
  }
  .brand { display: flex; align-items: center; gap: 8px; padding: 4px 8px 16px; font-weight: 600; }
  .brand-mark { color: var(--text-color-kumo-brand); font-size: 20px; }
  .nav-group { margin-bottom: 16px; }
  .nav-title { font-size: var(--text-xs); color: var(--text-color-kumo-subtle); text-transform: uppercase; letter-spacing: 0.04em; padding: 0 8px; margin: 0 0 4px; }
  ul { list-style: none; margin: 0; padding: 0; }
  .nav-link {
    display: block; width: 100%; text-align: left;
    background: none; border: none; cursor: pointer;
    padding: 6px 8px; border-radius: 6px;
    font-size: var(--text-base); color: var(--text-color-kumo-default);
  }
  .nav-link:hover { background: var(--color-kumo-fill); }
  .nav-link.active { background: var(--color-kumo-tint); font-weight: 600; }
  .nav-link:disabled { opacity: 0.4; cursor: not-allowed; }
  .nav-link:disabled:hover { background: none; }
  .search-btn {
    display: flex; align-items: center; gap: 8px; width: 100%;
    padding: 6px 8px; margin-bottom: 12px; border-radius: 6px;
    background: var(--color-kumo-fill); border: 1px solid var(--color-kumo-hairline);
    color: var(--text-color-kumo-subtle); font-size: var(--text-sm); cursor: pointer;
  }
  .search-btn kbd {
    margin-left: auto; font-size: 11px; font-family: inherit;
    background: var(--color-kumo-base); border: 1px solid var(--color-kumo-hairline);
    border-radius: 4px; padding: 1px 5px;
  }
  .nav-divider { border: none; border-top: 1px solid var(--color-kumo-hairline); margin: 12px 0; }
  .nav-collapse {
    display: flex; align-items: center; gap: 6px; width: 100%;
    background: none; border: none; cursor: pointer;
    font-size: var(--text-xs); color: var(--text-color-kumo-subtle);
    text-transform: uppercase; letter-spacing: 0.04em; padding: 4px 8px; font-weight: 600;
  }
  .chev { display: inline-block; transition: transform 0.15s; font-size: 10px; }
  .chev.open { transform: rotate(90deg); }
  .nav-count {
    margin-left: auto; font-size: 11px; font-weight: 400;
    background: var(--color-kumo-fill); border-radius: 8px; padding: 0 6px;
  }
  .nav-filter { padding: 12px 0 4px; position: sticky; bottom: 0; background: var(--color-kumo-base); }
  .nav-filter input {
    width: 100%; box-sizing: border-box; padding: 6px 8px; border-radius: 6px;
    border: 1px solid var(--color-kumo-hairline); background: var(--color-kumo-base);
    color: var(--text-color-kumo-default); font-size: var(--text-sm);
  }
</style>
