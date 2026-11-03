<script>
  import { onMount } from 'svelte';
  import { NAV_STATIC, NAV_COMPONENTS, NAV_CHARTS, NAV_BLOCKS } from './nav-data.js';
  let { current = 'loader', onNavigate, onSearch } = $props();



  // Grup collapsible — Components terbuka default, sisanya tertutup.
  let expandedComponents = $state(true);
  let expandedCharts = $state(false);
  let expandedBlocks = $state(false);

  function isExpanded(key) {
    return key === 'components' ? expandedComponents : key === 'charts' ? expandedCharts : expandedBlocks;
  }
  function toggle(key) {
    if (key === 'components') expandedComponents = !expandedComponents;
    else if (key === 'charts') expandedCharts = !expandedCharts;
    else expandedBlocks = !expandedBlocks;
  }

  const GROUPS = [
    { key: 'components', title: 'Components', items: NAV_COMPONENTS },
    { key: 'charts', title: 'Charts', items: NAV_CHARTS },
    { key: 'blocks', title: 'Blocks', items: NAV_BLOCKS }
  ];

  // Derived per-group agar template subscribe ke signal expanded.
  const groupsState = $derived(
    GROUPS.map((g) => ({
      ...g,
      isOpen: g.key === 'components' ? expandedComponents : g.key === 'charts' ? expandedCharts : expandedBlocks
    }))
  );

  // Slug yang halamannya sudah ada (sisanya disabled sampai di-port).
  const AVAILABLE = new Set(['loader', 'tooltip', 'button', 'label', 'field', 'input', 'input-group', 'text', 'layer-card', 'icon']);
  function isAvailable(slug) {
    return AVAILABLE.has(slug);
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
      if (v) document.querySelector('.sidenav').scrollTop = Number(v);
    } catch {}
  });
</script>

<nav class="sidenav" onscroll={saveScroll}>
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
      {#each NAV_STATIC as item}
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

  {#each groupsState as group}
    <div class="nav-group">
      <button
        type="button"
        class="nav-collapse"
        aria-expanded={group.isOpen}
        onclick={() => { if (group.key === 'components') expandedComponents = !expandedComponents; else if (group.key === 'charts') expandedCharts = !expandedCharts; else expandedBlocks = !expandedBlocks; }}
      >
        <span class="chev" class:open={group.isOpen}>▸</span>
        {group.title}
        <span class="nav-count">{group.items.length}</span>
      </button>
      <div class="nav-collapse-body" class:is-open={group.isOpen}>
        <ul>
          {#each group.items as item}
            <li>
              <button
                type="button"
                class="nav-link nav-child"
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
    </div>
  {/each}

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
  .chev { display: inline-block; transition: transform 0.2s ease; font-size: 10px; }
  .chev.open { transform: rotate(90deg); }
  .nav-collapse-body {
    display: grid; grid-template-rows: 0fr;
    transition: grid-template-rows 0.25s ease, opacity 0.25s ease;
    opacity: 0;
  }
  .nav-collapse-body > ul { overflow: hidden; margin: 0; }
  .nav-collapse-body.open, .nav-collapse-body.is-open { grid-template-rows: 1fr; opacity: 1; }
  /* Indent: parent di 8px, child masuk 20px + garis panduan kiri */
  .nav-collapse { padding-left: 8px; }
  .nav-collapse-body > ul { border-left: 1px solid var(--color-kumo-hairline); margin-left: 14px; padding-left: 6px; }
  .nav-child { padding-left: 8px; }
  .nav-count {
    margin-left: auto; font-size: 11px; font-weight: 400;
    background: var(--color-kumo-fill); border-radius: 8px; padding: 0 6px;
  }
</style>
