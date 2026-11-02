<script>
  import LoaderDoc from './lib/docs/LoaderDoc.svelte';
  import TooltipDoc from './lib/docs/TooltipDoc.svelte';
  import SidebarNav from './lib/docs/SidebarNav.svelte';
  import ThemeToggle from './lib/docs/ThemeToggle.svelte';

  const PAGES = { loader: LoaderDoc, tooltip: TooltipDoc };

  let current = $state('loader');
  let mode = $state('light');

  $effect(() => {
    document.documentElement.dataset.mode = mode;
  });

  function navigate(slug) {
    if (PAGES[slug]) current = slug;
  }

  const Page = $derived(PAGES[current] ?? LoaderDoc);
</script>

<div class="shell">
  <SidebarNav {current} onNavigate={navigate} />
  <div class="content">
    <header class="topbar">
      <span class="crumb">{current}</span>
      <ThemeToggle {mode} onToggle={() => (mode = mode === 'light' ? 'dark' : 'light')} />
    </header>
    <main>
      <Page />
    </main>
  </div>
</div>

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
</style>
