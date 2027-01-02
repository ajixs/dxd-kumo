<script>
  import { Icon, Sidebar } from '@dxd/kumo';
</script>

{#snippet gearIcon()}<Icon name="gear" size={16} />{/snippet}
{#snippet lockIcon()}<Icon name="lock" size={16} />{/snippet}
{#snippet bellIcon()}<Icon name="bell" size={16} />{/snippet}

{#snippet demoMain(text)}
  <main class="flex flex-1 flex-col items-center justify-center gap-2 p-8 text-base text-kumo-subtle">
    {text ?? 'Main content area'}
  </main>
{/snippet}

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
