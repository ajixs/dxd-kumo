<script>
  import LoaderDoc from './lib/docs/LoaderDoc.svelte';
  import TooltipDoc from './lib/docs/TooltipDoc.svelte';
  import ButtonDoc from './lib/docs/ButtonDoc.svelte';
  import StubDoc from './lib/docs/StubDoc.svelte';
  import SidebarNav from './lib/docs/SidebarNav.svelte';
  import SearchDialog from './lib/docs/SearchDialog.svelte';
  import ThemeToggle from './lib/docs/ThemeToggle.svelte';
  import CopyPageButton from './lib/docs/CopyPageButton.svelte';
  import TableOfContents from './lib/docs/TableOfContents.svelte';

  const PAGES = { loader: LoaderDoc, tooltip: TooltipDoc, button: ButtonDoc };

  let current = $state(
    typeof location !== 'undefined' && location.hash ? location.hash.slice(1) : 'loader'
  );
  let mode = $state(
    typeof localStorage !== 'undefined' ? localStorage.getItem('kumo-mode') || 'light' : 'light'
  );
  let searchOpen = $state(false);
  let drawerOpen = $state(false);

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
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  function navigate(slug) {
    current = slug;
    drawerOpen = false;
    try { location.hash = slug; } catch {}
  }

  const Page = $derived(PAGES[current] ?? StubDoc);
  const pageProps = $derived(PAGES[current] ? {} : { slug: current });
  // ToC: kumpulkan heading h2/h3 dari halaman yang aktif.
  const headings = $derived(
    PAGES[current]
      ? [
          ...document.querySelectorAll('main h2'),
          ...document.querySelectorAll('main h3'),
        ].map((h) => h.id || h.textContent.trim().toLowerCase().replace(/\s+/g, '-'))
      : []
  );
</script>

<div class="shell">
  <button type="button" class="drawer-btn" onclick={() => (drawerOpen = true)} aria-label="Open navigation">☰</button>
  <div class="sidebar-wrap" class:open={drawerOpen}>
    <div class="scrim" onclick={() => (drawerOpen = false)}></div>
    <SidebarNav {current} onNavigate={navigate} onSearch={() => (searchOpen = true)} />
  </div>
  <div class="content">
    <header class="topbar">
      <span class="crumb">{current}</span>
      <div class="topbar-right">
        <CopyPageButton align="end" />
        <ThemeToggle {mode} onToggle={() => (mode = mode === 'light' ? 'dark' : 'light')} />
      </div>
    </header>
    <main class="kumo-prose">
      <Page {...pageProps} />
    </main>
    {#if headings.length}
      <aside class="toc-sidebar">
        <TableOfContents {headings} />
      </aside>
    {/if}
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
  .crumb { font-size: var(--text-sm); color: var(--text-color-kumo-subtle); text-transform: capitalize; }
  main { padding: 24px; max-width: 960px; margin: 0 auto; }
  .drawer-btn {
    display: none; position: fixed; top: 12px; left: 12px; z-index: 40;
    background: var(--color-kumo-base); border: 1px solid var(--color-kumo-hairline);
    border-radius: 6px; padding: 6px 10px; font-size: 16px; cursor: pointer;
  }
  .scrim { display: none; }
  .sidebar-wrap { display: contents; }
  @media (max-width: 768px) {
    .drawer-btn { display: block; }
    .topbar { padding-left: 52px; }
    .sidebar-wrap { display: block; }
    .sidebar-wrap { position: fixed; inset: 0; z-index: 50; pointer-events: none; }
    .sidebar-wrap :global(.sidenav) { transform: translateX(-100%); transition: transform 0.2s; height: 100vh; }
    .sidebar-wrap.open { pointer-events: auto; }
    .sidebar-wrap.open :global(.sidenav) { transform: translateX(0); }
    .sidebar-wrap.open .scrim {
      display: block; position: fixed; inset: 0;
      background: rgba(0, 0, 0, 0.4);
    }
  }
</style>
