<script>
  import { Icon, Sidebar } from '@dxd/kumo';
</script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}

<Sidebar.Provider>
  <Sidebar>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Overview</Sidebar.GroupLabel>
        <Sidebar.Menu>
          <Sidebar.MenuButton icon={houseIcon} active>Home</Sidebar.MenuButton>
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
    <Sidebar.Footer>
      <Sidebar.Trigger />
    </Sidebar.Footer>
  </Sidebar>
  <main class="flex-1">Content</main>
</Sidebar.Provider>
