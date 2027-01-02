<script>
  import { Icon, Sidebar, useSidebar } from '@dxd/kumo';

  let mobileWidth = $state(390);
</script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet chartIcon()}<Icon name="chart-line" size={16} />{/snippet}
{#snippet globeIcon()}<Icon name="globe" size={16} />{/snippet}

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

{#snippet mobileOpen()}
  <!-- useSidebar() runs while Sidebar.Provider renders this snippet. -->
  {@const sidebar = useSidebar()}
  <main class="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-base text-kumo-subtle">
    <button
      type="button"
      class="cursor-pointer rounded-lg border border-kumo-line bg-kumo-base px-3 py-1.5 text-sm text-kumo-default hover:bg-kumo-tint"
      onclick={() => sidebar.setOpenMobile(true)}
    >
      Open sidebar
    </button>
    <p>Click the button to open the mobile sheet</p>
    <p class="text-sm">Press Escape or click the backdrop to close</p>
    <p class="text-xs">isMobile: {sidebar.isMobile}</p>
  </main>
{/snippet}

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
      {@render mobileOpen()}
    </Sidebar.Provider>
  </div>
</div>
