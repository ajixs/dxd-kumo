<script>
  import { Icon, Sidebar } from '@dxd/kumo';
</script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet chartIcon()}<Icon name="chart-line" size={16} />{/snippet}
{#snippet codeIcon()}<Icon name="code" size={16} />{/snippet}
{#snippet folderIcon()}<Icon name="folder" size={16} />{/snippet}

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
