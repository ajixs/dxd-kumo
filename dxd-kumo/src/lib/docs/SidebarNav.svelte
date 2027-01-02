<script>
  import { onMount, tick } from 'svelte';
  import { NAV_STATIC, NAV_COMPONENTS, NAV_CHARTS, NAV_BLOCKS, AVAILABLE_PAGES } from './nav-data.js';
  let { current = 'loader', onNavigate, onSearch, onClose = undefined } = $props();



  // Tekan default sesuai route aktif; route Charts/Blocks tetap auto-expand.
  const startsWithGroup = (slug, group) => slug === group || slug.startsWith(`${group}/`);
  let expandedComponents = $state(!startsWithGroup(current, 'charts') && !startsWithGroup(current, 'blocks'));
  let expandedCharts = $state(startsWithGroup(current, 'charts'));
  let expandedBlocks = $state(startsWithGroup(current, 'blocks'));

  $effect(() => {
    if (startsWithGroup(current, 'charts')) expandedCharts = true;
    if (startsWithGroup(current, 'blocks')) expandedBlocks = true;
  });

  let navEl = $state(null);
  $effect(() => {
    const slug = current;
    if (!slug) return;
    tick().then(() => {
      navEl?.querySelector('.nav-link.active')?.scrollIntoView?.({ block: 'nearest' });
    });
  });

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

  // Derived per-group so the template subscribes to the expanded signal.
  const groupsState = $derived(
    GROUPS.map((g) => ({
      ...g,
      isOpen: g.key === 'components' ? expandedComponents : g.key === 'charts' ? expandedCharts : expandedBlocks
    }))
  );

  function isAvailable(slug) {
    return AVAILABLE_PAGES.has(slug);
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

<nav class="sidenav" bind:this={navEl} onscroll={saveScroll}>
  <!-- Desktop spacer: upstream's panel starts with an empty
       `<div className="h-12 flex-none border-b border-kumo-hairline" />`, because
       the "Kumo" label is a separate fixed element above the panel. Without this
       the panel's own brand collided with that label (two brands stacked at the
       same coordinates). -->
  <div class="nav-spacer" aria-hidden="true"></div>

  <div class="brand">
    <span class="brand-mark">⬢</span>
    <span class="brand-name">Kumo Svelte</span>
    <!-- Upstream's mobile drawer header has an explicit close button
         (`<Button aria-label="Close menu"><XIcon /></Button>`). Without it the
         only way out is tapping the scrim, which is not discoverable. -->
    <button type="button" class="brand-close" aria-label="Close menu" onclick={() => onClose?.()}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
        <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
      </svg>
    </button>
  </div>

  <button type="button" class="search-btn" onclick={() => onSearch?.()}>
    <span class="search-icon">⌕</span>
    <span class="search-text">Search…</span>
    <kbd>⌘K</kbd>
  </button>

  <div class="nav-group">
    <ul>
      {#each NAV_STATIC as item (item.slug)}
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

  {#each groupsState as group (group.key)}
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
          {#each group.items as item (item.slug)}
            <li>
              {#if item.href}
                <a
                  class="nav-link nav-child"
                  class:active={current === item.slug}
                  href={item.href}
                  title={item.label}
                >
                  {item.label}
                </a>
              {:else}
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
              {/if}
            </li>
          {/each}
        </ul>
      </div>
    </div>
  {/each}

</nav>

<style>
  /* Visuals only. Size and positioning live in app.css: this <style> is
     component-scoped, so a `width`/`position` here silently outranks the shell
     rules that drive the desktop slide and the 280px mobile drawer. */
  .sidenav {
    border-right: 1px solid var(--color-kumo-hairline);
    padding: 16px 12px;
    overflow-y: auto;
    background: var(--color-kumo-base);
  }
  .nav-spacer { display: none; }
  .brand { display: flex; align-items: center; gap: 8px; padding: 4px 8px 16px; font-weight: 600; }

  /* Desktop (>= 1024px, same breakpoint as the shell in app.css): upstream shows
     the brand as a fixed label above the panel, and the panel opens with a bare
     48px header rule. Keeping the in-panel brand here would duplicate it. */
  @media (min-width: 1024px) {
    .sidenav { padding-top: 0; }
    .brand { display: none; }
    .nav-spacer {
      display: block;
      position: sticky;
      top: 0;
      height: 48px;
      margin: 0 -12px 16px;
      background: var(--color-kumo-canvas);
      border-bottom: 1px solid var(--color-kumo-hairline);
      z-index: 1;
    }
  }
  .brand-mark { color: var(--text-color-kumo-brand); font-size: 20px; }
  .brand-close {
    display: inline-flex; align-items: center; justify-content: center;
    margin-left: auto; width: 28px; height: 28px; padding: 0;
    background: none; border: none; border-radius: 6px; cursor: pointer;
    color: var(--text-color-kumo-subtle);
  }
  .brand-close:hover { background: var(--color-kumo-fill); color: var(--text-color-kumo-default); }
  .nav-group { margin-bottom: 16px; }
  ul { list-style: none; margin: 0; padding: 0; }
  .nav-link {
    display: block; width: 100%; text-align: left;
    background: none; border: none; cursor: pointer;
    padding: 6px 8px; border-radius: 6px;
    font-size: var(--text-base); color: var(--text-color-kumo-default);
    text-decoration: none;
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
  .nav-collapse-body.is-open { grid-template-rows: 1fr; opacity: 1; }
  /* Indent: parent di 8px, child masuk 20px + garis panduan kiri */
  .nav-collapse { padding-left: 8px; }
  .nav-collapse-body > ul { border-left: 1px solid var(--color-kumo-hairline); margin-left: 14px; padding-left: 6px; }
  .nav-child { padding-left: 8px; }
  .nav-count {
    margin-left: auto; font-size: 11px; font-weight: 400;
    background: var(--color-kumo-fill); border-radius: 8px; padding: 0 6px;
  }
</style>
