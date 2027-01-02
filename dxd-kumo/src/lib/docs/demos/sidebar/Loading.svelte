<script>
  import { Icon, Sidebar } from '@dxd/kumo';

  let loading = $state(true);
</script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet chartIcon()}<Icon name="chart-line" size={16} />{/snippet}
{#snippet globeIcon()}<Icon name="globe" size={16} />{/snippet}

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
