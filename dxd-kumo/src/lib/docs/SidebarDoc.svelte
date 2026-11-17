<script>
  import Sidebar from '../custom/sidebar-compound.js';
  import Icon from '../custom/Icon.svelte';
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import ScrollToItemMain from './SidebarScrollToItemMain.svelte';
  import MobileOpenMain from './SidebarMobileOpenMain.svelte';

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

  const basicCode = `<script>
  import { Icon, Sidebar } from '@dxd/kumo';
<\/script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet chartIcon()}<Icon name="chart-line" size={16} />{/snippet}
{#snippet globeIcon()}<Icon name="globe" size={16} />{/snippet}
{#snippet codeIcon()}<Icon name="code" size={16} />{/snippet}
{#snippet folderIcon()}<Icon name="folder" size={16} />{/snippet}

<Sidebar.Provider contained defaultOpen>
  <Sidebar>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Overview</Sidebar.GroupLabel>
        <Sidebar.Menu>
          <Sidebar.MenuButton icon={houseIcon} active>Home</Sidebar.MenuButton>
          <Sidebar.MenuButton icon={chartIcon}>Analytics</Sidebar.MenuButton>
          <Sidebar.MenuButton icon={globeIcon}>Domains</Sidebar.MenuButton>
        </Sidebar.Menu>
      </Sidebar.Group>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Build</Sidebar.GroupLabel>
        <Sidebar.Menu>
          <Sidebar.MenuItem>
            <Sidebar.Collapsible defaultOpen>
              <Sidebar.CollapsibleTrigger>
                {#snippet trigger({ props })}
                  <Sidebar.MenuButton {...props} icon={codeIcon}>
                    Compute
                    <Sidebar.MenuChevron />
                  </Sidebar.MenuButton>
                {/snippet}
              </Sidebar.CollapsibleTrigger>
              <Sidebar.CollapsibleContent>
                <Sidebar.MenuSub>
                  <Sidebar.MenuSubButton active>Workers & Pages</Sidebar.MenuSubButton>
                  <Sidebar.MenuSubButton>Durable Objects</Sidebar.MenuSubButton>
                </Sidebar.MenuSub>
              </Sidebar.CollapsibleContent>
            </Sidebar.Collapsible>
          </Sidebar.MenuItem>
          <Sidebar.MenuButton icon={folderIcon}>Storage</Sidebar.MenuButton>
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar>
  <main class="flex-1">Content</main>
</Sidebar.Provider>`;

  const toggleCode = `<script>
  import { Icon, Sidebar } from '@dxd/kumo';
<\/script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet chartIcon()}<Icon name="chart-line" size={16} />{/snippet}
{#snippet codeIcon()}<Icon name="code" size={16} />{/snippet}
{#snippet brandLogo()}
  <span class="flex items-center gap-2 px-3 text-sm font-semibold text-kumo-strong">
    <Icon name="grid-four" size={16} />
    Company
  </span>
{/snippet}

<Sidebar.Provider contained defaultOpen>
  <Sidebar>
    <Sidebar.Header>{@render brandLogo()}</Sidebar.Header>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.Menu>
          <Sidebar.MenuButton icon={houseIcon} tooltip="Home" active>Home</Sidebar.MenuButton>
          <Sidebar.MenuButton icon={chartIcon} tooltip="Analytics">Analytics</Sidebar.MenuButton>
          <Sidebar.MenuButton icon={codeIcon} tooltip="Compute">Compute</Sidebar.MenuButton>
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
    <Sidebar.Footer class="!px-[11px]">
      <Sidebar.Trigger />
    </Sidebar.Footer>
  </Sidebar>
  <main class="flex-1">Content</main>
</Sidebar.Provider>`;

  const loadingCode = `<script>
  import { Icon, Sidebar } from '@dxd/kumo';

  let loading = $state(true);
<\/script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet brandLogo()}
  <span class="flex items-center gap-2 px-3 text-sm font-semibold text-kumo-strong">
    <Icon name="grid-four" size={16} />
    Company
  </span>
{/snippet}

<Sidebar.Provider contained defaultOpen>
  <Sidebar>
    <Sidebar.Header>{@render brandLogo()}</Sidebar.Header>
    {#if loading}
      <Sidebar.Loading />
    {:else}
      <Sidebar.Content>
        <Sidebar.Group>
          <Sidebar.Menu>
            <Sidebar.MenuButton icon={houseIcon} active>Home</Sidebar.MenuButton>
          </Sidebar.Menu>
        </Sidebar.Group>
      </Sidebar.Content>
    {/if}
    <Sidebar.Footer class="!px-[11px]"><Sidebar.Trigger /></Sidebar.Footer>
  </Sidebar>
</Sidebar.Provider>`;

  const resizableCode = `<script>
  import { Icon, Sidebar } from '@dxd/kumo';
<\/script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}

<Sidebar.Provider contained defaultOpen resizable defaultWidth={280}>
  <Sidebar>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.Menu>
          <Sidebar.MenuButton icon={houseIcon} active>Home</Sidebar.MenuButton>
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
    <Sidebar.ResizeHandle />
  </Sidebar>
  <main class="flex-1">Drag the sidebar edge to resize</main>
</Sidebar.Provider>`;

  const rightCode = `<script>
  import { Icon, Sidebar } from '@dxd/kumo';
<\/script>

{#snippet gearIcon()}<Icon name="gear" size={16} />{/snippet}

<Sidebar.Provider contained defaultOpen side="right">
  <main class="flex-1">Content</main>
  <Sidebar>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.Menu>
          <Sidebar.MenuButton icon={gearIcon} active>Settings</Sidebar.MenuButton>
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar>
</Sidebar.Provider>`;

  const peekingCode = `<script>
  import { Icon, Sidebar } from '@dxd/kumo';
<\/script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet brandLogo()}
  <span class="flex items-center gap-2 px-3 text-sm font-semibold text-kumo-strong">
    <Icon name="grid-four" size={16} />
    Company
  </span>
{/snippet}

<Sidebar.Provider contained defaultOpen={false} peekable>
  <Sidebar>
    <Sidebar.Header>{@render brandLogo()}</Sidebar.Header>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.Menu>
          <Sidebar.MenuButton icon={houseIcon} active>Home</Sidebar.MenuButton>
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
    <Sidebar.Footer class="!px-[11px]"><Sidebar.Trigger /></Sidebar.Footer>
  </Sidebar>
  <main class="flex-1">Hover the collapsed rail to peek</main>
</Sidebar.Provider>`;

  const autoScrollCode = `<script>
  import { Icon, Sidebar } from '@dxd/kumo';

  const items = ['Overview', 'Workers', 'Pages', 'Durable Objects', 'R2 Buckets'];
<\/script>

{#snippet codeIcon()}<Icon name="code" size={16} />{/snippet}

<Sidebar.Provider contained defaultOpen>
  <Sidebar>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.Menu>
          <Sidebar.MenuItem>
            <Sidebar.Collapsible autoScrollOnOpen>
              <Sidebar.CollapsibleTrigger>
                {#snippet trigger({ props })}
                  <Sidebar.MenuButton {...props} icon={codeIcon}>
                    Compute
                    <Sidebar.MenuChevron />
                  </Sidebar.MenuButton>
                {/snippet}
              </Sidebar.CollapsibleTrigger>
              <Sidebar.CollapsibleContent>
                <Sidebar.MenuSub>
                  {#each items as item}<Sidebar.MenuSubButton>{item}</Sidebar.MenuSubButton>{/each}
                </Sidebar.MenuSub>
              </Sidebar.CollapsibleContent>
            </Sidebar.Collapsible>
          </Sidebar.MenuItem>
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar>
</Sidebar.Provider>`;

  const transitionCode = `<script>
  import { Icon, Sidebar } from '@dxd/kumo';

  let lastChange = $state(null);
<\/script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet chartIcon()}<Icon name="chart-line" size={16} />{/snippet}
{#snippet globeIcon()}<Icon name="globe" size={16} />{/snippet}
{#snippet brandLogo()}
  <span class="flex items-center gap-2 px-3 text-sm font-semibold text-kumo-strong">
    <Icon name="grid-four" size={16} />
    Company
  </span>
{/snippet}
{#snippet overviewMenu()}
  <Sidebar.Group>
    <Sidebar.GroupLabel>Overview</Sidebar.GroupLabel>
    <Sidebar.Menu>
      <Sidebar.MenuButton icon={houseIcon} active>Home</Sidebar.MenuButton>
      <Sidebar.MenuButton icon={chartIcon}>Analytics</Sidebar.MenuButton>
      <Sidebar.MenuButton icon={globeIcon}>Domains</Sidebar.MenuButton>
    </Sidebar.Menu>
  </Sidebar.Group>
{/snippet}

<Sidebar.Provider
  contained
  defaultOpen
  onOpenChangeComplete={(open) => (lastChange = open ? 'opened' : 'closed')}
>
  <Sidebar>
    <Sidebar.Header>{@render brandLogo()}</Sidebar.Header>
    <Sidebar.Content>{@render overviewMenu()}</Sidebar.Content>
    <Sidebar.Footer class="!px-[11px]">
      <Sidebar.Trigger />
    </Sidebar.Footer>
  </Sidebar>
  <main class="flex flex-1 flex-col items-center justify-center gap-2 p-8 text-base text-kumo-subtle">
    <p>
      Last completed change:
      <strong class="text-kumo-strong">{lastChange ?? '—'}</strong>
    </p>
  </main>
</Sidebar.Provider>`;
  const scrollToItemCode = `// File: ScrollToItemButtons.svelte
<script>
  import { useSidebar } from '@dxd/kumo/components/sidebar';

  // Must live in a descendant of Sidebar.Provider: Svelte reads context at
  // component init, so this call cannot sit in the provider's own file.
  const sidebar = useSidebar();
<\/script>

<main class="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-base text-kumo-subtle">
  <p>Scroll a tagged item into view without touching the document scroll.</p>
  <div class="flex flex-wrap justify-center gap-2">
    <button onclick={() => sidebar.scrollToItem('item-0', { align: 'start' })}>First</button>
    <button onclick={() => sidebar.scrollToItem('item-12', { align: 'center' })}>
      Item 13 (center)
    </button>
    <button onclick={() => sidebar.scrollToItem('item-23', { align: 'end' })}>Last</button>
  </div>
</main>

// File: App.svelte
<script>
  import { Sidebar } from '@dxd/kumo';
  import ScrollToItemButtons from './ScrollToItemButtons.svelte';

  const items = Array.from({ length: 24 }, (_, i) => \`Item \${i + 1}\`);
<\/script>

<Sidebar.Provider contained defaultOpen>
  <Sidebar>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Items</Sidebar.GroupLabel>
        <Sidebar.Menu>
          {#each items as item, i (item)}
            <Sidebar.MenuButton itemId={\`item-\${i}\`}>{item}</Sidebar.MenuButton>
          {/each}
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar>
  <ScrollToItemButtons />
</Sidebar.Provider>`;

  const slidingViewsCode = `<script>
  import { Icon, Sidebar } from '@dxd/kumo';

  let surface = $state('account');
<\/script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet gearIcon()}<Icon name="gear" size={16} />{/snippet}
{#snippet globeIcon()}<Icon name="globe" size={16} />{/snippet}
{#snippet arrowLeftIcon()}<Icon name="arrow-left" size={16} />{/snippet}

<Sidebar.Provider contained defaultOpen>
  <Sidebar>
    <Sidebar.SlidingViews activeKey={surface}>
      <Sidebar.SlidingView value="account">
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.GroupLabel>Account</Sidebar.GroupLabel>
            <Sidebar.Menu>
              <Sidebar.MenuButton icon={houseIcon} active>Home</Sidebar.MenuButton>
              <Sidebar.MenuButton icon={gearIcon} onclick={() => (surface = 'zone')}>
                Zone settings
              </Sidebar.MenuButton>
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar.SlidingView>
      <Sidebar.SlidingView value="zone">
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.GroupLabel>Zone</Sidebar.GroupLabel>
            <Sidebar.Menu>
              <Sidebar.MenuButton icon={globeIcon} active>example.com</Sidebar.MenuButton>
              <Sidebar.MenuButton icon={arrowLeftIcon} onclick={() => (surface = 'account')}>
                Back
              </Sidebar.MenuButton>
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar.SlidingView>
    </Sidebar.SlidingViews>
    <Sidebar.Footer class="!px-[11px]"><Sidebar.Trigger /></Sidebar.Footer>
  </Sidebar>
</Sidebar.Provider>`;

  const mobileCode = `<script>
  import { Icon, Sidebar } from '@dxd/kumo';

  let open = $state(false);
<\/script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet brandLogo()}
  <span class="flex items-center gap-2 px-3 text-sm font-semibold text-kumo-strong">
    <Icon name="grid-four" size={16} />
    Company
  </span>
{/snippet}

<Sidebar.Provider
  contained
  mobileBreakpoint={9999}
  {open}
  onOpenChange={(next) => (open = next)}
>
  <Sidebar>
    <Sidebar.Header>{@render brandLogo()}</Sidebar.Header>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Overview</Sidebar.GroupLabel>
        <Sidebar.Menu>
          <Sidebar.MenuButton icon={houseIcon} active>Home</Sidebar.MenuButton>
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
    <Sidebar.Footer class="!px-[11px]"><Sidebar.Trigger /></Sidebar.Footer>
  </Sidebar>
  <main class="flex-1">
    <button onclick={() => (open = true)}>Open sidebar</button>
  </main>
</Sidebar.Provider>`;

  const fullScreenMobileCode = `<script>
  import { Icon, Sidebar } from '@dxd/kumo';

  let open = $state(false);
<\/script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}

<Sidebar.Provider
  contained
  mobileBreakpoint={9999}
  {open}
  onOpenChange={(next) => (open = next)}
>
  <Sidebar fullScreenOnMobile>
    <Sidebar.Header>
      <span class="flex-1 truncate text-sm font-semibold">Navigation</span>
      <Sidebar.Close />
    </Sidebar.Header>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.Menu>
          <Sidebar.MenuButton icon={houseIcon} active>Home</Sidebar.MenuButton>
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar>
  <main class="flex-1">
    <button onclick={() => (open = true)}>Open sidebar</button>
  </main>
</Sidebar.Provider>`;

  // ---------------------------------------------------------------- demo state ---
  let lastChange = $state(null);
  let surface = $state('account');
  let loading = $state(true);
  let mobileWidth = $state(390);

  const scrollItems = Array.from({ length: 24 }, (_, i) => `Item ${i + 1}`);
  const autoScrollItems = [
    'Overview', 'Workers', 'Pages', 'Durable Objects', 'R2 Buckets',
    'KV Namespaces', 'Queues', 'Cron Triggers', 'Logs', 'Metrics',
  ];
</script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet chartIcon()}<Icon name="chart-line" size={16} />{/snippet}
{#snippet globeIcon()}<Icon name="globe" size={16} />{/snippet}
{#snippet codeIcon()}<Icon name="code" size={16} />{/snippet}
{#snippet folderIcon()}<Icon name="folder" size={16} />{/snippet}
{#snippet gearIcon()}<Icon name="gear" size={16} />{/snippet}
{#snippet arrowLeftIcon()}<Icon name="arrow-left" size={16} />{/snippet}
{#snippet lockIcon()}<Icon name="lock" size={16} />{/snippet}
{#snippet bellIcon()}<Icon name="bell" size={16} />{/snippet}
{#snippet userIcon()}<Icon name="user" size={16} />{/snippet}

{#snippet brandLogo()}
  <div
    class="flex w-full min-w-0 items-center gap-2 px-3 transition-[padding] duration-(--sidebar-animation-duration) ease-(--sidebar-easing) group-data-[state=collapsed]/sidebar:px-2"
  >
    <span class="shrink-0 text-kumo-brand"><Icon name="grid-four" size={16} /></span>
    <span class="flex-1 truncate text-sm font-semibold text-kumo-strong">Company</span>
  </div>
{/snippet}

{#snippet demoMain(text)}
  <main class="flex flex-1 flex-col items-center justify-center gap-2 p-8 text-base text-kumo-subtle">
    {text ?? 'Main content area'}
  </main>
{/snippet}

{#snippet overviewMenu()}
  <Sidebar.Group>
    <Sidebar.GroupLabel>Overview</Sidebar.GroupLabel>
    <Sidebar.Menu>
      <Sidebar.MenuButton icon={houseIcon} active>Home</Sidebar.MenuButton>
      <Sidebar.MenuButton icon={chartIcon}>Analytics</Sidebar.MenuButton>
      <Sidebar.MenuButton icon={globeIcon}>Domains</Sidebar.MenuButton>
    </Sidebar.Menu>
  </Sidebar.Group>
{/snippet}

<h1>Sidebar</h1>
<p>
  A responsive navigation panel with expand/collapse, resize, mobile sheet,
  collapsible sections, and animated transitions between navigation surfaces.
</p>

<ComponentExample code={basicCode}>
  <div class="relative h-[540px] w-full overflow-hidden rounded-lg border border-kumo-line bg-kumo-base">
    <Sidebar.Provider contained defaultOpen class="h-full min-h-0!">
      <Sidebar>
        <Sidebar.Content>
          {@render overviewMenu()}
          <Sidebar.Group>
            <Sidebar.GroupLabel>Build</Sidebar.GroupLabel>
            <Sidebar.Menu>
              <Sidebar.MenuItem>
                <Sidebar.Collapsible defaultOpen>
                  <Sidebar.CollapsibleTrigger>
                    {#snippet trigger({ props })}
                      <Sidebar.MenuButton {...props} icon={codeIcon}>
                        Compute
                        <Sidebar.MenuChevron />
                      </Sidebar.MenuButton>
                    {/snippet}
                  </Sidebar.CollapsibleTrigger>
                  <Sidebar.CollapsibleContent>
                    <Sidebar.MenuSub>
                      <Sidebar.MenuSubButton active>Workers &amp; Pages</Sidebar.MenuSubButton>
                      <Sidebar.MenuSubButton>Durable Objects</Sidebar.MenuSubButton>
                    </Sidebar.MenuSub>
                  </Sidebar.CollapsibleContent>
                </Sidebar.Collapsible>
              </Sidebar.MenuItem>
              <Sidebar.MenuButton icon={folderIcon}>Storage</Sidebar.MenuButton>
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar>
      {@render demoMain()}
    </Sidebar.Provider>
  </div>
</ComponentExample>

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
<ComponentExample code={basicCode}>
  <div class="relative h-[540px] w-full overflow-hidden rounded-lg border border-kumo-line bg-kumo-base">
    <Sidebar.Provider contained defaultOpen class="h-full min-h-0!">
      <Sidebar>
        <Sidebar.Content>
          {@render overviewMenu()}
          <Sidebar.Group>
            <Sidebar.GroupLabel>Build</Sidebar.GroupLabel>
            <Sidebar.Menu>
              <Sidebar.MenuButton icon={codeIcon}>Compute</Sidebar.MenuButton>
              <Sidebar.MenuButton icon={folderIcon}>Storage</Sidebar.MenuButton>
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar>
      {@render demoMain()}
    </Sidebar.Provider>
  </div>
</ComponentExample>

<h3>Toggle &amp; Collapsed State</h3>
<p>
  The trigger toggles between expanded and icon-only. Tooltips appear only while
  collapsed.
</p>
<ComponentExample code={toggleCode}>
  <div class="relative h-[540px] w-full overflow-hidden rounded-lg border border-kumo-line bg-kumo-base">
    <Sidebar.Provider contained defaultOpen class="h-full min-h-0!">
      <Sidebar>
        <Sidebar.Header>{@render brandLogo()}</Sidebar.Header>
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.Menu>
              <Sidebar.MenuButton icon={houseIcon} tooltip="Home" active>Home</Sidebar.MenuButton>
              <Sidebar.MenuButton icon={chartIcon} tooltip="Analytics">Analytics</Sidebar.MenuButton>
              <Sidebar.MenuButton icon={codeIcon} tooltip="Compute">Compute</Sidebar.MenuButton>
              <Sidebar.MenuButton icon={folderIcon} tooltip="Storage">Storage</Sidebar.MenuButton>
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
        <Sidebar.Footer class="!px-[11px]">
          <Sidebar.Trigger />
        </Sidebar.Footer>
      </Sidebar>
      {@render demoMain('Click the trigger in the footer to collapse the sidebar')}
    </Sidebar.Provider>
  </div>
</ComponentExample>

<h3>Loading</h3>
<p>
  Replace the nav with <code>Sidebar.Loading</code> while routes or permissions
  resolve. Rows are nav-shaped skeletons composed from <code>SkeletonLine</code>.
</p>
<ComponentExample code={loadingCode}>
  <div class="relative h-[540px] w-full overflow-hidden rounded-lg border border-kumo-line bg-kumo-base">
    <Sidebar.Provider contained defaultOpen class="h-full min-h-0!">
      <Sidebar>
        <Sidebar.Header>{@render brandLogo()}</Sidebar.Header>
        {#if loading}
          <Sidebar.Loading />
        {:else}
          <Sidebar.Content>{@render overviewMenu()}</Sidebar.Content>
        {/if}
        <Sidebar.Footer class="!px-[11px]">
          <Sidebar.Trigger />
          <button
            type="button"
            class="cursor-pointer rounded-md border border-kumo-line px-2 py-1 text-xs text-kumo-default"
            onclick={() => (loading = !loading)}
          >
            {loading ? 'Show nav' : 'Show loading'}
          </button>
        </Sidebar.Footer>
      </Sidebar>
      {@render demoMain('Toggle the loading state from the footer')}
    </Sidebar.Provider>
  </div>
</ComponentExample>

<h3>Resizable</h3>
<p>
  Set <code>resizable</code> to enable drag-to-resize. Drag inward past
  <code>minWidth</code> to auto-collapse; drag outward to expand again.
</p>
<ComponentExample code={resizableCode}>
  <div class="relative h-[540px] w-full overflow-hidden rounded-lg border border-kumo-line bg-kumo-base">
    <Sidebar.Provider contained defaultOpen resizable defaultWidth={280} class="h-full min-h-0!">
      <Sidebar>
        <Sidebar.Content>{@render overviewMenu()}</Sidebar.Content>
        <Sidebar.ResizeHandle />
      </Sidebar>
      {@render demoMain('Drag the sidebar edge to resize')}
    </Sidebar.Provider>
  </div>
</ComponentExample>

<h3>Right Side</h3>
<p>Set <code>side="right"</code> to dock the sidebar to the trailing edge.</p>
<ComponentExample code={rightCode}>
  <div class="relative h-[540px] w-full overflow-hidden rounded-lg border border-kumo-line bg-kumo-base">
    <Sidebar.Provider contained defaultOpen side="right" class="h-full min-h-0!">
      {@render demoMain()}
      <Sidebar>
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.GroupLabel>Settings</Sidebar.GroupLabel>
            <Sidebar.Menu>
              <Sidebar.MenuButton icon={gearIcon} active>General</Sidebar.MenuButton>
              <Sidebar.MenuButton icon={lockIcon}>Access</Sidebar.MenuButton>
              <Sidebar.MenuButton icon={bellIcon}>Notifications</Sidebar.MenuButton>
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar>
    </Sidebar.Provider>
  </div>
</ComponentExample>

<h3>Peeking</h3>
<p>
  With <code>peekable</code>, hovering the collapsed sidebar temporarily expands
  it. <code>state</code> becomes <code>"peeking"</code> during the peek.
</p>
<ComponentExample code={peekingCode}>
  <div class="relative h-[540px] w-full overflow-hidden rounded-lg border border-kumo-line bg-kumo-base">
    <Sidebar.Provider contained defaultOpen={false} peekable class="h-full min-h-0!">
      <Sidebar>
        <Sidebar.Header>{@render brandLogo()}</Sidebar.Header>
        <Sidebar.Content>{@render overviewMenu()}</Sidebar.Content>
        <Sidebar.Footer class="!px-[11px]">
          <Sidebar.Trigger />
        </Sidebar.Footer>
      </Sidebar>
      {@render demoMain('Hover the collapsed rail to peek')}
    </Sidebar.Provider>
  </div>
</ComponentExample>

<h3>Auto Scroll</h3>
<p>
  <code>autoScrollOnOpen</code> scrolls an opened section into view once the
  expand animation finishes.
</p>
<ComponentExample code={autoScrollCode}>
  <div class="relative h-[540px] w-full overflow-hidden rounded-lg border border-kumo-line bg-kumo-base">
    <Sidebar.Provider contained defaultOpen class="h-full min-h-0!">
      <Sidebar>
        <Sidebar.Content>
          {@render overviewMenu()}
          <Sidebar.Group>
            <Sidebar.GroupLabel>Build</Sidebar.GroupLabel>
            <Sidebar.Menu>
              {#each Array(6) as _, i (i)}
                <Sidebar.MenuButton icon={folderIcon}>Section {i + 1}</Sidebar.MenuButton>
              {/each}
              <Sidebar.MenuItem>
                <Sidebar.Collapsible autoScrollOnOpen>
                  <Sidebar.CollapsibleTrigger>
                    {#snippet trigger({ props })}
                      <Sidebar.MenuButton {...props} icon={codeIcon}>
                        Compute
                        <Sidebar.MenuChevron />
                      </Sidebar.MenuButton>
                    {/snippet}
                  </Sidebar.CollapsibleTrigger>
                  <Sidebar.CollapsibleContent>
                    <Sidebar.MenuSub>
                      {#each autoScrollItems as item (item)}
                        <Sidebar.MenuSubButton>{item}</Sidebar.MenuSubButton>
                      {/each}
                    </Sidebar.MenuSub>
                  </Sidebar.CollapsibleContent>
                </Sidebar.Collapsible>
              </Sidebar.MenuItem>
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar>
      {@render demoMain('Open "Compute" to see the content scroll into view')}
    </Sidebar.Provider>
  </div>
</ComponentExample>

<h3>Transition Completion</h3>
<p>
  <code>onOpenChangeComplete</code> fires after the expand/collapse transition
  settles, not on every state change.
</p>
<ComponentExample code={transitionCode}>
  <div class="relative h-[540px] w-full overflow-hidden rounded-lg border border-kumo-line bg-kumo-base">
    <Sidebar.Provider
      contained
      defaultOpen
      class="h-full min-h-0!"
      onOpenChangeComplete={(open) => (lastChange = open ? 'opened' : 'closed')}
    >
      <Sidebar>
        <Sidebar.Header>{@render brandLogo()}</Sidebar.Header>
        <Sidebar.Content>{@render overviewMenu()}</Sidebar.Content>
        <Sidebar.Footer class="!px-[11px]">
          <Sidebar.Trigger />
        </Sidebar.Footer>
      </Sidebar>
      <main class="flex flex-1 flex-col items-center justify-center gap-2 p-8 text-base text-kumo-subtle">
        <p>Last completed change: <strong class="text-kumo-strong">{lastChange ?? '—'}</strong></p>
      </main>
    </Sidebar.Provider>
  </div>
</ComponentExample>

<h3>Scroll to Item</h3>
<p>
  Tag items with <code>itemId</code> and call
  <code>useSidebar().scrollToItem(id, &#123; align &#125;)</code> to bring one into view
  without scrolling the document.
</p>
<ComponentExample code={scrollToItemCode}>
  <div class="relative h-[540px] w-full overflow-hidden rounded-lg border border-kumo-line bg-kumo-base">
    <Sidebar.Provider contained defaultOpen class="h-full min-h-0!">
      <Sidebar>
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.GroupLabel>Items</Sidebar.GroupLabel>
            <Sidebar.Menu>
              {#each scrollItems as item, i (item)}
                <Sidebar.MenuButton itemId={`item-${i}`} icon={folderIcon}>{item}</Sidebar.MenuButton>
              {/each}
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar>
      <ScrollToItemMain />
    </Sidebar.Provider>
  </div>
</ComponentExample>

<h3>Sliding Views</h3>
<p>
  <code>SlidingViews</code> animates horizontal transitions between navigation
  surfaces. Inactive views are <code>inert</code> and <code>aria-hidden</code>.
</p>
<ComponentExample code={slidingViewsCode}>
  <div class="relative h-[540px] w-full overflow-hidden rounded-lg border border-kumo-line bg-kumo-base">
    <Sidebar.Provider contained defaultOpen class="h-full min-h-0!">
      <Sidebar>
        <Sidebar.SlidingViews activeKey={surface}>
          <Sidebar.SlidingView value="account">
            <Sidebar.Content>
              <Sidebar.Group>
                <Sidebar.GroupLabel>Account</Sidebar.GroupLabel>
                <Sidebar.Menu>
                  <Sidebar.MenuButton icon={houseIcon} active>Home</Sidebar.MenuButton>
                  <Sidebar.MenuButton icon={gearIcon} onclick={() => (surface = 'zone')}>
                    Zone settings
                  </Sidebar.MenuButton>
                </Sidebar.Menu>
              </Sidebar.Group>
            </Sidebar.Content>
          </Sidebar.SlidingView>
          <Sidebar.SlidingView value="zone">
            <Sidebar.Content>
              <Sidebar.Group>
                <Sidebar.GroupLabel>Zone</Sidebar.GroupLabel>
                <Sidebar.Menu>
                  <Sidebar.MenuButton icon={globeIcon} active>example.com</Sidebar.MenuButton>
                  <Sidebar.MenuButton icon={arrowLeftIcon} onclick={() => (surface = 'account')}>
                    Back
                  </Sidebar.MenuButton>
                </Sidebar.Menu>
              </Sidebar.Group>
            </Sidebar.Content>
          </Sidebar.SlidingView>
        </Sidebar.SlidingViews>
        <Sidebar.Footer class="!px-[11px]">
          <Sidebar.Trigger />
        </Sidebar.Footer>
      </Sidebar>
      {@render demoMain('Click "Zone settings" to slide to the second view')}
    </Sidebar.Provider>
  </div>
</ComponentExample>

<h3>Full Example</h3>
<p>Header, grouped nav, collapsible section, badge, and a footer trigger.</p>
<ComponentExample code={basicCode}>
  <div class="relative h-[540px] w-full overflow-hidden rounded-lg border border-kumo-line bg-kumo-base">
    <Sidebar.Provider contained defaultOpen class="h-full min-h-0!">
      <Sidebar>
        <Sidebar.Header>{@render brandLogo()}</Sidebar.Header>
        <Sidebar.Content>
          {@render overviewMenu()}
          <Sidebar.Group>
            <Sidebar.GroupLabel>Build</Sidebar.GroupLabel>
            <Sidebar.Menu>
              <Sidebar.MenuItem>
                <Sidebar.Collapsible defaultOpen>
                  <Sidebar.CollapsibleTrigger>
                    {#snippet trigger({ props })}
                      <Sidebar.MenuButton {...props} icon={codeIcon}>
                        Compute
                        <Sidebar.MenuChevron />
                      </Sidebar.MenuButton>
                    {/snippet}
                  </Sidebar.CollapsibleTrigger>
                  <Sidebar.CollapsibleContent>
                    <Sidebar.MenuSub>
                      <Sidebar.MenuSubButton active>Workers &amp; Pages</Sidebar.MenuSubButton>
                      <Sidebar.MenuSubButton>
                        Containers
                        <Sidebar.MenuBadge>Beta</Sidebar.MenuBadge>
                      </Sidebar.MenuSubButton>
                      <Sidebar.MenuSubButton>Durable Objects</Sidebar.MenuSubButton>
                    </Sidebar.MenuSub>
                  </Sidebar.CollapsibleContent>
                </Sidebar.Collapsible>
              </Sidebar.MenuItem>
              <Sidebar.MenuButton icon={folderIcon}>Storage</Sidebar.MenuButton>
            </Sidebar.Menu>
          </Sidebar.Group>
          <Sidebar.Group>
            <Sidebar.GroupLabel>Account</Sidebar.GroupLabel>
            <Sidebar.Menu>
              <Sidebar.MenuButton icon={lockIcon}>Access</Sidebar.MenuButton>
              <Sidebar.MenuButton icon={userIcon}>Members</Sidebar.MenuButton>
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
        <Sidebar.Separator />
        <Sidebar.Footer class="!px-[11px]">
          <Sidebar.Trigger />
        </Sidebar.Footer>
      </Sidebar>
      {@render demoMain()}
    </Sidebar.Provider>
  </div>
</ComponentExample>

<h3>Mobile</h3>
<p>
  Below <code>mobileBreakpoint</code> the sidebar becomes a modal sheet with a
  backdrop, focus trap, and Escape-to-close.
</p>
<ComponentExample code={mobileCode}>
  <div class="relative h-[540px] w-full overflow-hidden rounded-lg border border-kumo-line bg-kumo-base">
    <Sidebar.Provider contained mobileBreakpoint={9999} class="h-full min-h-0!">
      <Sidebar>
        <Sidebar.Header>{@render brandLogo()}</Sidebar.Header>
        <Sidebar.Content>{@render overviewMenu()}</Sidebar.Content>
        <Sidebar.Footer class="!px-[11px]">
          <Sidebar.Trigger />
        </Sidebar.Footer>
      </Sidebar>
      <MobileOpenMain />
    </Sidebar.Provider>
  </div>
</ComponentExample>

<h3>Full-screen mobile</h3>
<p>
  <code>fullScreenOnMobile</code> expands the sheet to the viewport width and
  drops the backdrop. Pair it with <code>Sidebar.Close</code> in the header.
</p>
<ComponentExample code={fullScreenMobileCode}>
  <div class="flex flex-col gap-3">
    <label class="flex flex-wrap items-center gap-3 text-sm text-kumo-subtle">
      <span class="shrink-0">Viewport</span>
      <input type="range" min={280} max={720} bind:value={mobileWidth} class="min-w-0 flex-1 cursor-pointer" />
      <span class="w-14 shrink-0 text-right tabular-nums">{mobileWidth}px</span>
    </label>
    <div
      class="relative h-[540px] max-w-full overflow-hidden rounded-lg border border-kumo-line bg-kumo-base"
      style="width: {mobileWidth}px;"
    >
      <Sidebar.Provider contained mobileBreakpoint={9999} class="h-full min-h-0!">
        <Sidebar fullScreenOnMobile>
          <Sidebar.Header>
            <span class="flex-1 truncate text-sm font-semibold text-kumo-strong">Navigation</span>
            <Sidebar.Close />
          </Sidebar.Header>
          <Sidebar.Content>{@render overviewMenu()}</Sidebar.Content>
          <Sidebar.Footer class="!px-[11px]">
            <Sidebar.Trigger />
          </Sidebar.Footer>
        </Sidebar>
        <MobileOpenMain />
      </Sidebar.Provider>
    </div>
  </div>
</ComponentExample>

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
