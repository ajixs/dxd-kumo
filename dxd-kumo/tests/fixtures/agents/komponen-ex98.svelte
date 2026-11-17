<script>
  import { Icon, Sidebar } from '@dxd/kumo';

  let surface = $state('account');
</script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet gearIcon()}<Icon name="gear" size={16} />{/snippet}
{#snippet globeIcon()}<Icon name="globe" size={16} />{/snippet}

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
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar.SlidingView>
    </Sidebar.SlidingViews>
  </Sidebar>
</Sidebar.Provider>
