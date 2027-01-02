<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import SidebarIntro from './demos/sidebar/Intro.svelte';
  import SidebarBasic from './demos/sidebar/Basic.svelte';
  import SidebarToggle from './demos/sidebar/Toggle.svelte';
  import SidebarLoading from './demos/sidebar/Loading.svelte';
  import SidebarResizable from './demos/sidebar/Resizable.svelte';
  import SidebarRightSide from './demos/sidebar/RightSide.svelte';
  import SidebarPeeking from './demos/sidebar/Peeking.svelte';
  import SidebarAutoScroll from './demos/sidebar/AutoScroll.svelte';
  import SidebarTransitionCompletion from './demos/sidebar/TransitionCompletion.svelte';
  import SidebarScrollToItem from './demos/sidebar/ScrollToItem.svelte';
  import SidebarSlidingViews from './demos/sidebar/SlidingViews.svelte';
  import SidebarFullExample from './demos/sidebar/FullExample.svelte';
  import SidebarMobile from './demos/sidebar/Mobile.svelte';
  import SidebarFullScreenMobile from './demos/sidebar/FullScreenMobile.svelte';
  import introCode from './demos/sidebar/Intro.svelte?raw';
  import basicCode from './demos/sidebar/Basic.svelte?raw';
  import toggleCode from './demos/sidebar/Toggle.svelte?raw';
  import loadingCode from './demos/sidebar/Loading.svelte?raw';
  import resizableCode from './demos/sidebar/Resizable.svelte?raw';
  import rightCode from './demos/sidebar/RightSide.svelte?raw';
  import peekingCode from './demos/sidebar/Peeking.svelte?raw';
  import autoScrollCode from './demos/sidebar/AutoScroll.svelte?raw';
  import transitionCode from './demos/sidebar/TransitionCompletion.svelte?raw';
  import scrollToItemCode from './demos/sidebar/ScrollToItem.svelte?raw';
  import slidingViewsCode from './demos/sidebar/SlidingViews.svelte?raw';
  import fullExampleCode from './demos/sidebar/FullExample.svelte?raw';
  import mobileCode from './demos/sidebar/Mobile.svelte?raw';
  import fullScreenMobileCode from './demos/sidebar/FullScreenMobile.svelte?raw';

  const barrelCode = `import { Sidebar } from '@dxd/kumo';`;
  const granularCode = `import { Sidebar } from '@dxd/kumo/components/sidebar';`;

  const usageCode = `<script>
  import { Icon, Sidebar } from '@dxd/kumo';
<\/script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet globeIcon()}<Icon name="globe" size={16} />{/snippet}

<Sidebar.Provider>
  <Sidebar>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Overview</Sidebar.GroupLabel>
        <Sidebar.Menu>
          <Sidebar.MenuButton icon={houseIcon} active>Home</Sidebar.MenuButton>
          <Sidebar.MenuButton icon={globeIcon}>Domains</Sidebar.MenuButton>
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
    <Sidebar.Footer>
      <Sidebar.Trigger />
    </Sidebar.Footer>
  </Sidebar>
  <main class="flex-1">Content</main>
</Sidebar.Provider>`;
</script>

<h1>Sidebar</h1>
<p>
  A responsive navigation panel with expand/collapse, resize, mobile sheet,
  collapsible sections, and animated transitions between navigation surfaces.
</p>

<ComponentExample code={introCode}><SidebarIntro /></ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />

<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Basic</h3>
<p>Minimal sidebar with groups and active state. No header or footer.</p>
<ComponentExample code={basicCode}><SidebarBasic /></ComponentExample>

<h3>Toggle &amp; Collapsed State</h3>
<p>
  The trigger toggles between expanded and icon-only. Tooltips appear only while
  collapsed.
</p>
<ComponentExample code={toggleCode}><SidebarToggle /></ComponentExample>

<h3>Loading</h3>
<p>
  Replace the nav with <code>Sidebar.Loading</code> while routes or permissions
  resolve. Rows are nav-shaped skeletons composed from <code>SkeletonLine</code>.
</p>
<ComponentExample code={loadingCode}><SidebarLoading /></ComponentExample>

<h3>Resizable</h3>
<p>
  Set <code>resizable</code> to enable drag-to-resize. Drag inward past
  <code>minWidth</code> to auto-collapse; drag outward to expand again.
</p>
<ComponentExample code={resizableCode}><SidebarResizable /></ComponentExample>

<h3>Right Side</h3>
<p>Set <code>side="right"</code> to dock the sidebar to the trailing edge.</p>
<ComponentExample code={rightCode}><SidebarRightSide /></ComponentExample>

<h3>Peeking</h3>
<p>
  With <code>peekable</code>, hovering the collapsed sidebar temporarily expands
  it. <code>state</code> becomes <code>"peeking"</code> during the peek.
</p>
<ComponentExample code={peekingCode}><SidebarPeeking /></ComponentExample>

<h3>Auto Scroll</h3>
<p>
  <code>autoScrollOnOpen</code> scrolls an opened section into view once the
  expand animation finishes.
</p>
<ComponentExample code={autoScrollCode}><SidebarAutoScroll /></ComponentExample>

<h3>Transition Completion</h3>
<p>
  <code>onOpenChangeComplete</code> fires after the expand/collapse transition
  settles, not on every state change.
</p>
<ComponentExample code={transitionCode}><SidebarTransitionCompletion /></ComponentExample>

<h3>Scroll to Item</h3>
<p>
  Tag items with <code>itemId</code> and call
  <code>useSidebar().scrollToItem(id, &#123; align &#125;)</code> to bring one into view
  without scrolling the document.
</p>
<ComponentExample code={scrollToItemCode}><SidebarScrollToItem /></ComponentExample>

<h3>Sliding Views</h3>
<p>
  <code>SlidingViews</code> animates horizontal transitions between navigation
  surfaces. Inactive views are <code>inert</code> and <code>aria-hidden</code>.
</p>
<ComponentExample code={slidingViewsCode}><SidebarSlidingViews /></ComponentExample>

<h3>Full Example</h3>
<p>Header, grouped nav, collapsible section, badge, and a footer trigger.</p>
<ComponentExample code={fullExampleCode}><SidebarFullExample /></ComponentExample>

<h3>Mobile</h3>
<p>
  Below <code>mobileBreakpoint</code> the sidebar becomes a modal sheet with a
  backdrop, focus trap, and Escape-to-close.
</p>
<ComponentExample code={mobileCode}><SidebarMobile /></ComponentExample>

<h3>Full-screen mobile</h3>
<p>
  <code>fullScreenOnMobile</code> expands the sheet to the viewport width and
  drops the backdrop. Pair it with <code>Sidebar.Close</code> in the header.
</p>
<ComponentExample code={fullScreenMobileCode}><SidebarFullScreenMobile /></ComponentExample>

<h2>API Reference</h2>

<h3>Sidebar</h3>
<PropsTable component="Sidebar" />

<h3>Sidebar.Provider</h3>
<PropsTable component="Sidebar.Provider" />

<h3>Sidebar.Content</h3>
<p>
  Scrollable middle section (<code>flex-1 overflow-y-auto</code>). Use
  <code>Header</code> / <code>Footer</code> to pin content above or below this
  scroll area.
</p>

<h3>Sidebar.MenuButton</h3>
<PropsTable component="Sidebar.MenuButton" />

<h3>Sidebar.MenuSubButton</h3>
<p>
  Button inside a sub-menu for nested navigation. Auto-wraps in
  <code>&lt;li&gt;</code> — no <code>MenuSubItem</code> wrapper needed.
</p>
<PropsTable component="Sidebar.MenuSubButton" />
