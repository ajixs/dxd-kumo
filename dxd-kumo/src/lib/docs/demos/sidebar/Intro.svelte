<script>
  import { Icon, Sidebar } from '@dxd/kumo';
</script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet chartIcon()}<Icon name="chart-line" size={16} />{/snippet}
{#snippet globeIcon()}<Icon name="globe" size={16} />{/snippet}
{#snippet codeIcon()}<Icon name="code" size={16} />{/snippet}
{#snippet folderIcon()}<Icon name="folder" size={16} />{/snippet}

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
