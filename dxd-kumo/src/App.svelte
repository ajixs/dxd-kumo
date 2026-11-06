<script>
  import LoaderDoc from './lib/docs/LoaderDoc.svelte';
  import TooltipDoc from './lib/docs/TooltipDoc.svelte';
  import ButtonDoc from './lib/docs/ButtonDoc.svelte';
  import StubDoc from './lib/docs/StubDoc.svelte';
  import SidebarNav from './lib/docs/SidebarNav.svelte';
  import SearchDialog from './lib/docs/SearchDialog.svelte';
  import ThemeToggle from './lib/docs/ThemeToggle.svelte';
  import LabelDoc from './lib/docs/LabelDoc.svelte';
  import FieldDoc from './lib/docs/FieldDoc.svelte';
  import InputDoc from './lib/docs/InputDoc.svelte';
  import InputAreaDoc from './lib/docs/InputAreaDoc.svelte';
  import InputGroupDoc from './lib/docs/InputGroupDoc.svelte';
  import TextDoc from './lib/docs/TextDoc.svelte';
  import LayerCardDoc from './lib/docs/LayerCardDoc.svelte';
  import IconDoc from './lib/docs/IconDoc.svelte';
  import BadgeDoc from './lib/docs/BadgeDoc.svelte';
  import GridDoc from './lib/docs/GridDoc.svelte';
  import MeterDoc from './lib/docs/MeterDoc.svelte';
  import CollapsibleDoc from './lib/docs/CollapsibleDoc.svelte';
import CodeDoc from './lib/docs/CodeDoc.svelte';
import CloudflareLogoDoc from './lib/docs/CloudflareLogoDoc.svelte';
import SurfaceDoc from './lib/docs/SurfaceDoc.svelte';
import LinkDoc from './lib/docs/LinkDoc.svelte';
import SwitchDoc from './lib/docs/SwitchDoc.svelte';
import ButtonGroupDoc from './lib/docs/ButtonGroupDoc.svelte';
import DropdownDoc from './lib/docs/DropdownDoc.svelte';
import CodeHighlightedDoc from './lib/docs/CodeHighlightedDoc.svelte';
import PopoverDoc from './lib/docs/PopoverDoc.svelte';
import TabsDoc from './lib/docs/TabsDoc.svelte';
import TableOfContentsDoc from './lib/docs/TableOfContentsDoc.svelte';
import RadioDoc from './lib/docs/RadioDoc.svelte';


  import { BUILD_VERSION } from './lib/build-version.js';

  const PAGES = { loader: LoaderDoc, tooltip: TooltipDoc, button: ButtonDoc, label: LabelDoc, field: FieldDoc, input: InputDoc, 'input-area': InputAreaDoc, 'input-group': InputGroupDoc, text: TextDoc, 'layer-card': LayerCardDoc, icon: IconDoc, badge: BadgeDoc, grid: GridDoc, meter: MeterDoc, collapsible: CollapsibleDoc, code: CodeDoc, 'code-highlighted': CodeHighlightedDoc, 'cloudflare-logo': CloudflareLogoDoc, surface: SurfaceDoc, link: LinkDoc, 'button-group': ButtonGroupDoc, dropdown: DropdownDoc, popover: PopoverDoc, radio: RadioDoc, switch: SwitchDoc, tabs: TabsDoc, 'table-of-contents': TableOfContentsDoc };

  let current = $state(
    typeof location !== 'undefined' && location.hash ? location.hash.slice(1) : 'loader'
  );
  let mode = $state(
    typeof localStorage !== 'undefined' ? localStorage.getItem('kumo-mode') || 'light' : 'light'
  );
  let searchOpen = $state(false);
  let drawerOpen = $state(false);
  let sidebarCollapsed = $state(false);

  $effect(() => {
    document.documentElement.dataset.mode = mode;
    try { localStorage.setItem('kumo-mode', mode); } catch {}
  });

  // Cmd+K / Ctrl+K buka search.
  $effect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchOpen = true;
      }
    }
    // Back/forward + paste link hash: sinkronkan halaman.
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

  const CurrentPage = $derived(PAGES[current]);

  // {#key current} block below remounts the page on every route change.
</script>

<div class="shell">
  <button type="button" class="drawer-btn" onclick={() => (drawerOpen = true)} aria-label="Open navigation">☰</button>
  <div class="sidebar-wrap" class:open={drawerOpen} class:collapsed={sidebarCollapsed}>
    <button type="button" class="scrim" aria-label="Close navigation" onclick={() => (drawerOpen = false)}></button>
    <SidebarNav {current} onNavigate={navigate} onSearch={() => (searchOpen = true)} />
  </div>
  <div class="content">
    <header class="topbar">
      <button type="button" class="drawer-btn-inline" onclick={() => (sidebarCollapsed = !sidebarCollapsed)} aria-label="Toggle navigation">
        <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 4h12v1.5H2zm0 3.5h12V9H2zm0 3.5h12v1.5H2z"/></svg>
      </button>
      <button type="button" class="app-icon" onclick={() => navigate('loader')} aria-label="Kumo home">
        <span class="app-mark">⬢</span>
      </button>
      <div class="topbar-right">
        <ThemeToggle {mode} onToggle={() => (mode = mode === 'light' ? 'dark' : 'light')} />
      </div>
      <span class="build-badge" title="major.minor.components.build">{BUILD_VERSION}</span>
    </header>
    <main class="kumo-prose">
      {#key current}
        {#if CurrentPage}
          <CurrentPage />
        {:else}
          <StubDoc slug={current} />
        {/if}
      {/key}
    </main>
  </div>
</div>

{#if searchOpen}
  <SearchDialog onClose={() => (searchOpen = false)} onNavigate={navigate} />
{/if}

<style>
  .shell { display: flex; min-height: 100vh; }
  .content { flex: 1; min-width: 0; }
  .topbar {
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 24px;
    border-bottom: 1px solid var(--color-kumo-hairline);
    background: var(--color-kumo-base);
    position: sticky; top: 0; z-index: 10;
  }
  .app-icon { display: inline-flex; align-items: center; justify-content: center; background: none; border: none; cursor: pointer; color: var(--text-color-kumo-default); padding: 4px; border-radius: 6px; }
  .app-icon:hover { background: var(--color-kumo-fill); }
  .app-mark { color: var(--text-color-kumo-brand); font-size: 22px; line-height: 1; }
  .topbar-right { display: flex; align-items: center; gap: 8px; }
  .build-badge {
    position: absolute; bottom: 12px; right: 64px;
    font-size: 9px; font-weight: 600; font-family: ui-monospace, monospace;
    color: var(--text-color-kumo-muted, #666);
    border: 1px solid var(--color-kumo-hairline);
    border-radius: 4px; padding: 1px 6px; white-space: nowrap;
    background: var(--color-kumo-base);
  }
  .drawer-btn-inline { display: inline-flex; align-items: center; justify-content: center; background: none; border: none; cursor: pointer; color: var(--text-color-kumo-default); padding: 6px; border-radius: 6px; }
  .drawer-btn-inline:hover { background: var(--color-kumo-fill); }
  main { padding: 24px; max-width: 960px; margin: 0 auto; }
  .drawer-btn {
    display: none;
  }
  @media (max-width: 767px) {
    .drawer-btn {
      display: inline-flex; align-items: center; justify-content: center;
      position: fixed; top: 10px; left: 10px; z-index: 60;
      width: 36px; height: 36px; border-radius: 8px;
      background: var(--color-kumo-base); color: var(--text-color-kumo-default);
      border: 1px solid var(--color-kumo-hairline); cursor: pointer;
    }
    .drawer-btn-inline { display: none; }
  }
  @media (min-width: 768px) {
    .drawer-btn { display: none; }
    .drawer-btn-inline { display: inline-flex; }
  }
  .scrim { display: none; border: 0; padding: 0; }
  .sidebar-wrap {
    width: 240px; flex-shrink: 0; overflow: hidden;
    transition: width 0.25s ease, opacity 0.25s ease, margin 0.25s ease;
    position: sticky; top: 0; height: 100vh; align-self: flex-start;
  }
  .sidebar-wrap :global(.sidenav) { width: 240px; }
  .sidebar-wrap.collapsed { width: 0; opacity: 0; margin: 0; }
  @media (max-width: 767px) {
    .topbar { padding-left: 52px; }
    .sidebar-wrap { width: auto; overflow: visible; opacity: 1; }
    .sidebar-wrap.collapsed { width: 0; opacity: 0; margin: 0; pointer-events: none; }
    /* Mobile drawer: sidebar-wrap tetap di flow (bukan fixed overlay),
       hanya .sidenav yang fixed position saat terbuka */
    .sidebar-wrap:not(.open) { position: relative; inset: auto; z-index: auto; }
    .sidebar-wrap { position: relative; inset: auto; z-index: auto; pointer-events: auto; }
    .sidebar-wrap :global(.sidenav) { transform: translateX(-100%); transition: transform 0.25s ease; height: 100vh; width: 280px; position: fixed; top: 0; left: 0; z-index: 80; }
    .sidebar-wrap.open :global(.sidenav) { transform: translateX(0); }
    .sidebar-wrap .scrim { display: block; position: fixed; inset: 0; z-index: 70; background: rgba(0,0,0,0.4); opacity: 0; pointer-events: none; transition: opacity 0.25s ease; }
    .sidebar-wrap.open .scrim { opacity: 1; pointer-events: auto; }
  }
</style>
