<script>
  import LoaderDoc from './lib/docs/LoaderDoc.svelte';
  import SkeletonLineDoc from './lib/docs/SkeletonLineDoc.svelte';
import BannerDoc from './lib/docs/BannerDoc.svelte';
import DialogDoc from './lib/docs/DialogDoc.svelte';
import BreadcrumbsDoc from './lib/docs/BreadcrumbsDoc.svelte';
import PaginationDoc from './lib/docs/PaginationDoc.svelte';
import ToolbarDoc from './lib/docs/ToolbarDoc.svelte';
import LayerDialogDoc from './lib/docs/LayerDialogDoc.svelte';
import ToastDoc from './lib/docs/ToastDoc.svelte';
  import TooltipDoc from './lib/docs/TooltipDoc.svelte';
  import ButtonDoc from './lib/docs/ButtonDoc.svelte';
  import StubDoc from './lib/docs/StubDoc.svelte';
  import SidebarDoc from './lib/docs/SidebarDoc.svelte';
  import InstallationDoc from './lib/docs/InstallationDoc.svelte';
  import ColorsSemanticDoc from './lib/docs/SemanticColorsDoc.svelte';
  import AccessibilityDoc from './lib/docs/AccessibilityDoc.svelte';
  import CliDoc from './lib/docs/CliDoc.svelte';
  import ContributingDoc from './lib/docs/ContributingDoc.svelte';
  import RegistryDoc from './lib/docs/RegistryDoc.svelte';
  import StreamingDoc from './lib/docs/StreamingDoc.svelte';
  import FigmaDoc from './lib/docs/FigmaDoc.svelte';
  import ComponentsVsBlocksDoc from './lib/docs/ComponentsVsBlocksDoc.svelte';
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
import CheckboxDoc from './lib/docs/CheckboxDoc.svelte';
import SliderDoc from './lib/docs/SliderDoc.svelte';
import SelectDoc from './lib/docs/SelectDoc.svelte';
import SensitiveInputDoc from './lib/docs/SensitiveInputDoc.svelte';
import TagInputDoc from './lib/docs/TagInputDoc.svelte';
import DatePickerDoc from './lib/docs/DatePickerDoc.svelte';
import ComboboxDoc from './lib/docs/ComboboxDoc.svelte';
import ButtonGroupDoc from './lib/docs/ButtonGroupDoc.svelte';
import DropdownDoc from './lib/docs/DropdownDoc.svelte';
import CodeHighlightedDoc from './lib/docs/CodeHighlightedDoc.svelte';
import PopoverDoc from './lib/docs/PopoverDoc.svelte';
import TabsDoc from './lib/docs/TabsDoc.svelte';
import TableOfContentsDoc from './lib/docs/TableOfContentsDoc.svelte';
import RadioDoc from './lib/docs/RadioDoc.svelte';
import AutocompleteDoc from './lib/docs/AutocompleteDoc.svelte';
import CommandPaletteDoc from './lib/docs/CommandPaletteDoc.svelte';
import EmptyDoc from './lib/docs/EmptyDoc.svelte';
import ClipboardTextDoc from './lib/docs/ClipboardTextDoc.svelte';
import InlineCopyTextDoc from './lib/docs/InlineCopyTextDoc.svelte';
import TableDoc from './lib/docs/TableDoc.svelte';
import FlowDoc from './lib/docs/FlowDoc.svelte';
import TimeseriesDoc from './lib/docs/TimeseriesDoc.svelte';
import CustomChartDoc from './lib/docs/CustomChartDoc.svelte';
import ChartsDoc from './lib/docs/ChartsDoc.svelte';
import MapsDoc from './lib/docs/MapsDoc.svelte';
import SankeyDoc from './lib/docs/SankeyDoc.svelte';
import ColorsDoc from './lib/docs/ColorsDoc.svelte';
import PageHeaderDoc from './lib/docs/PageHeaderDoc.svelte';
import DashboardDoc from './lib/docs/DashboardDoc.svelte';
import TradingDoc from './lib/docs/TradingDoc.svelte';
import DeleteResourceDoc from './lib/docs/DeleteResourceDoc.svelte';
import ResourceListDoc from './lib/docs/ResourceListDoc.svelte';


  import { BUILD_VERSION } from './lib/build-version.js';

  const PAGES = { loader: LoaderDoc, tooltip: TooltipDoc, button: ButtonDoc, label: LabelDoc, field: FieldDoc, input: InputDoc, 'input-area': InputAreaDoc, 'input-group': InputGroupDoc, text: TextDoc, 'layer-card': LayerCardDoc, icon: IconDoc, badge: BadgeDoc, grid: GridDoc, meter: MeterDoc, collapsible: CollapsibleDoc, code: CodeDoc, 'code-highlighted': CodeHighlightedDoc, 'cloudflare-logo': CloudflareLogoDoc, surface: SurfaceDoc, link: LinkDoc, 'button-group': ButtonGroupDoc, dropdown: DropdownDoc, popover: PopoverDoc, radio: RadioDoc, switch: SwitchDoc,  checkbox: CheckboxDoc, slider: SliderDoc, select: SelectDoc, 'sensitive-input': SensitiveInputDoc, 'tag-input': TagInputDoc, 'date-picker': DatePickerDoc, combobox: ComboboxDoc, tabs: TabsDoc, 'table-of-contents': TableOfContentsDoc, autocomplete: AutocompleteDoc, 'command-palette': CommandPaletteDoc, 'skeleton-line': SkeletonLineDoc, banner: BannerDoc, dialog: DialogDoc, breadcrumbs: BreadcrumbsDoc, pagination: PaginationDoc, toolbar: ToolbarDoc, 'layer-dialog': LayerDialogDoc, toast: ToastDoc, empty: EmptyDoc, 'clipboard-text': ClipboardTextDoc, 'inline-copy-text': InlineCopyTextDoc, table: TableDoc, flow: FlowDoc, 'charts': ChartsDoc, 'charts/timeseries': TimeseriesDoc, 'charts/custom': CustomChartDoc, 'charts/maps': MapsDoc, 'charts/sankey': SankeyDoc, 'charts/colors': ColorsDoc, 'blocks/page-header': PageHeaderDoc, 'blocks/dashboard': DashboardDoc, 'blocks/trading-dashboard': TradingDoc, 'blocks/delete-resource': DeleteResourceDoc, 'blocks/resource-list': ResourceListDoc,
    installation: InstallationDoc, colors: ColorsSemanticDoc, accessibility: AccessibilityDoc,
    cli: CliDoc, contributing: ContributingDoc, registry: RegistryDoc, streaming: StreamingDoc,
    figma: FigmaDoc, 'components-vs-blocks': ComponentsVsBlocksDoc, sidebar: SidebarDoc } ;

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

  const CurrentPage = $derived(PAGES[current]);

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

