<script>
  import StubDoc from './lib/docs/StubDoc.svelte';
  import SidebarNav from './lib/docs/SidebarNav.svelte';
  import ThemeToggle from './lib/docs/ThemeToggle.svelte';


  import { BUILD_VERSION } from './lib/build-version.js';

  const PAGES = {
    loader: () => import('./lib/docs/LoaderDoc.svelte'),
    tooltip: () => import('./lib/docs/TooltipDoc.svelte'),
    button: () => import('./lib/docs/ButtonDoc.svelte'),
    label: () => import('./lib/docs/LabelDoc.svelte'),
    field: () => import('./lib/docs/FieldDoc.svelte'),
    input: () => import('./lib/docs/InputDoc.svelte'),
    'input-area': () => import('./lib/docs/InputAreaDoc.svelte'),
    'input-group': () => import('./lib/docs/InputGroupDoc.svelte'),
    text: () => import('./lib/docs/TextDoc.svelte'),
    'layer-card': () => import('./lib/docs/LayerCardDoc.svelte'),
    icon: () => import('./lib/docs/IconDoc.svelte'),
    badge: () => import('./lib/docs/BadgeDoc.svelte'),
    grid: () => import('./lib/docs/GridDoc.svelte'),
    meter: () => import('./lib/docs/MeterDoc.svelte'),
    collapsible: () => import('./lib/docs/CollapsibleDoc.svelte'),
    code: () => import('./lib/docs/CodeDoc.svelte'),
    'code-highlighted': () => import('./lib/docs/CodeHighlightedDoc.svelte'),
    'cloudflare-logo': () => import('./lib/docs/CloudflareLogoDoc.svelte'),
    surface: () => import('./lib/docs/SurfaceDoc.svelte'),
    link: () => import('./lib/docs/LinkDoc.svelte'),
    'button-group': () => import('./lib/docs/ButtonGroupDoc.svelte'),
    dropdown: () => import('./lib/docs/DropdownDoc.svelte'),
    popover: () => import('./lib/docs/PopoverDoc.svelte'),
    radio: () => import('./lib/docs/RadioDoc.svelte'),
    switch: () => import('./lib/docs/SwitchDoc.svelte'),
    checkbox: () => import('./lib/docs/CheckboxDoc.svelte'),
    slider: () => import('./lib/docs/SliderDoc.svelte'),
    select: () => import('./lib/docs/SelectDoc.svelte'),
    'sensitive-input': () => import('./lib/docs/SensitiveInputDoc.svelte'),
    'tag-input': () => import('./lib/docs/TagInputDoc.svelte'),
    'date-picker': () => import('./lib/docs/DatePickerDoc.svelte'),
    combobox: () => import('./lib/docs/ComboboxDoc.svelte'),
    tabs: () => import('./lib/docs/TabsDoc.svelte'),
    'table-of-contents': () => import('./lib/docs/TableOfContentsDoc.svelte'),
    autocomplete: () => import('./lib/docs/AutocompleteDoc.svelte'),
    'command-palette': () => import('./lib/docs/CommandPaletteDoc.svelte'),
    'skeleton-line': () => import('./lib/docs/SkeletonLineDoc.svelte'),
    banner: () => import('./lib/docs/BannerDoc.svelte'),
    dialog: () => import('./lib/docs/DialogDoc.svelte'),
    breadcrumbs: () => import('./lib/docs/BreadcrumbsDoc.svelte'),
    pagination: () => import('./lib/docs/PaginationDoc.svelte'),
    toolbar: () => import('./lib/docs/ToolbarDoc.svelte'),
    'layer-dialog': () => import('./lib/docs/LayerDialogDoc.svelte'),
    toast: () => import('./lib/docs/ToastDoc.svelte'),
    empty: () => import('./lib/docs/EmptyDoc.svelte'),
    'clipboard-text': () => import('./lib/docs/ClipboardTextDoc.svelte'),
    'inline-copy-text': () => import('./lib/docs/InlineCopyTextDoc.svelte'),
    table: () => import('./lib/docs/TableDoc.svelte'),
    flow: () => import('./lib/docs/FlowDoc.svelte'),
    charts: () => import('./lib/docs/ChartsDoc.svelte'),
    'charts/timeseries': () => import('./lib/docs/TimeseriesDoc.svelte'),
    'charts/custom': () => import('./lib/docs/CustomChartDoc.svelte'),
    'charts/maps': () => import('./lib/docs/MapsDoc.svelte'),
    'charts/sankey': () => import('./lib/docs/SankeyDoc.svelte'),
    'charts/colors': () => import('./lib/docs/ColorsDoc.svelte'),
    'blocks/page-header': () => import('./lib/docs/PageHeaderDoc.svelte'),
    'blocks/dashboard': () => import('./lib/docs/DashboardDoc.svelte'),
    'blocks/trading-dashboard': () => import('./lib/docs/TradingDoc.svelte'),
    'blocks/delete-resource': () => import('./lib/docs/DeleteResourceDoc.svelte'),
    'blocks/resource-list': () => import('./lib/docs/ResourceListDoc.svelte'),
    installation: () => import('./lib/docs/InstallationDoc.svelte'),
    colors: () => import('./lib/docs/SemanticColorsDoc.svelte'),
    accessibility: () => import('./lib/docs/AccessibilityDoc.svelte'),
    cli: () => import('./lib/docs/CliDoc.svelte'),
    contributing: () => import('./lib/docs/ContributingDoc.svelte'),
    registry: () => import('./lib/docs/RegistryDoc.svelte'),
    streaming: () => import('./lib/docs/StreamingDoc.svelte'),
    figma: () => import('./lib/docs/FigmaDoc.svelte'),
    'components-vs-blocks': () => import('./lib/docs/ComponentsVsBlocksDoc.svelte'),
    sidebar: () => import('./lib/docs/SidebarDoc.svelte'),
  } ;

  const initialSlug =
    typeof location !== 'undefined' && location.hash ? location.hash.slice(1) : 'loader';
  let current = $state(initialSlug);
  let CurrentPage = $state(null);
  let loadingPage = $state(Boolean(PAGES[initialSlug]));

  $effect(() => {
    const slug = current;
    const load = PAGES[slug];
    let cancelled = false;
    CurrentPage = null;
    loadingPage = Boolean(load);
    if (!load) return;
    load()
      .then((mod) => {
        if (cancelled) return;
        CurrentPage = mod.default;
        loadingPage = false;
      })
      .catch(() => {
        if (!cancelled) loadingPage = false;
      });
    return () => {
      cancelled = true;
    };
  });
  let mode = $state(
    typeof localStorage !== 'undefined' ? localStorage.getItem('kumo-mode') || 'light' : 'light'
  );
  let searchOpen = $state(false);
  let SearchDialogComp = $state(null);

  $effect(() => {
    if (!searchOpen || SearchDialogComp) return;
    let active = true;
    import('./lib/docs/SearchDialog.svelte').then((mod) => {
      if (active) SearchDialogComp = mod.default;
    });
    return () => {
      active = false;
    };
  });
  let drawerOpen = $state(false);
  let sidebarCollapsed = $state(false);

  $effect(() => {
    document.documentElement.dataset.mode = mode;
    try { localStorage.setItem('kumo-mode', mode); } catch {}
  });

  // Cmd+K / Ctrl+K opens search.
  $effect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchOpen = true;
      }
    }
    // Back/forward + pasted link hash: sync the page.
    function onHash() {
      const slug = location.hash ? location.hash.slice(1) : 'loader';
      if (slug !== current) current = slug;
    }
    window.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', onHash);
    };
  });

  function navigate(slug) {
    current = slug;
    drawerOpen = false;
    try { location.hash = slug; } catch {}
  }


  // {#key current} block below remounts the page on every route change.
</script>

<div class="shell">
  <div class="sidebar-wrap" class:open={drawerOpen} class:collapsed={sidebarCollapsed}>
    <button type="button" class="scrim" aria-label="Close navigation" onclick={() => (drawerOpen = false)}></button>
    <SidebarNav
      {current}
      onNavigate={navigate}
      onSearch={() => (searchOpen = true)}
      onClose={() => (drawerOpen = false)}
    />
  </div>
  <!-- Desktop rail: always visible, holds the sidebar toggle (upstream
       `fixed inset-y-0 left-0 w-12 z-50`, shown at lg+). -->
  <div class="rail">
    <div class="rail-top">
      <button
        type="button"
        class="rail-btn"
        aria-pressed={!sidebarCollapsed}
        aria-label="Toggle navigation"
        onclick={() => (sidebarCollapsed = !sidebarCollapsed)}
      >
        <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 4h12v1.5H2zm0 3.5h12V9H2zm0 3.5h12v1.5H2z"/></svg>
      </button>
    </div>
  </div>

  <!-- Desktop brand label: sits above the sliding panel (z-50 vs z-40), so the
       panel slides behind it, exactly like upstream. -->
  <!-- Desktop/tablet-landscape brand label. Carries the ⬢ mark so the logo is
       still visible at >=1024px, where the topbar's app-icon is hidden to avoid
       overlapping this very label. -->
  <div class="rail-brand">
    <span class="rail-mark" aria-hidden="true">⬢</span>
    <h1 class="rail-title">Kumo</h1>
  </div>

  <div class="content">
    <!-- Upstream StickyDocHeader: a flex-1 left area plus a 48px column on the
         right that holds the theme toggle. -->
    <header class="topbar">
      <div class="topbar-main">
        <!-- Upstream mobile header is ONE bar: [menu] Kumo ... [theme].
             The hamburger used to be a separate fixed button floating over the
             header, which read as three disconnected pieces. -->
        <button type="button" class="drawer-btn" onclick={() => (drawerOpen = true)} aria-label="Open navigation">
          <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 4h12v1.5H2zm0 3.5h12V9H2zm0 3.5h12v1.5H2z"/></svg>
        </button>
        <button type="button" class="app-icon" onclick={() => navigate('loader')} aria-label="Kumo home">
          <span class="app-mark">⬢</span>
        </button>
        <div class="topbar-right">
          <span class="build-badge" title="major.minor.components.build">{BUILD_VERSION}</span>
        </div>
      </div>
      <div class="topbar-actions">
        <ThemeToggle {mode} onToggle={() => (mode = mode === 'light' ? 'dark' : 'light')} />
      </div>
    </header>
    <main class="kumo-prose">
      {#key current}
        {#if loadingPage}
          <p class="p-8 text-kumo-subtle">Loading…</p>
        {:else}
          {#if CurrentPage}
            <CurrentPage />
          {:else}
            <StubDoc slug={current} />
          {/if}
        {/if}
      {/key}
    </main>
  </div>
</div>

{#if searchOpen && SearchDialogComp}
  <SearchDialogComp onClose={() => (searchOpen = false)} onNavigate={navigate} />
{/if}

