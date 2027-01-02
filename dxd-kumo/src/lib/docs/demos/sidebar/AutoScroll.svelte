<script>
  import { Icon, Sidebar } from '@dxd/kumo';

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
