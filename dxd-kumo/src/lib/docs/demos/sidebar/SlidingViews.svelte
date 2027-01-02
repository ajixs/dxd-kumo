<script>
  import { Icon, Sidebar } from '@dxd/kumo';

  let surface = $state('account');
</script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet gearIcon()}<Icon name="gear" size={16} />{/snippet}
{#snippet globeIcon()}<Icon name="globe" size={16} />{/snippet}
{#snippet arrowLeftIcon()}<Icon name="arrow-left" size={16} />{/snippet}

{#snippet demoMain(text)}
  <main class="flex flex-1 flex-col items-center justify-center gap-2 p-8 text-base text-kumo-subtle">
    {text ?? 'Main content area'}
  </main>
{/snippet}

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
