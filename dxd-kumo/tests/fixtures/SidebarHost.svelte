<script>
  // Host for the Sidebar audit. Covers the rail, the collapse trigger, the
  // loading placeholder and the side prop without pulling in any docs demo.
  import { Sidebar } from '../../src/lib/custom/index.js';
  import Icon from '../../src/lib/custom/Icon.svelte';

  let { side = 'left', loading = false } = $props();
</script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet chartIcon()}<Icon name="chart-line" size={16} />{/snippet}

<Sidebar.Provider contained defaultOpen {side}>
  <Sidebar>
    {#if loading}
      <Sidebar.Loading />
    {:else}
      <Sidebar.Content>
        <Sidebar.Group>
          <Sidebar.GroupLabel>Overview</Sidebar.GroupLabel>
          <Sidebar.Menu>
            <Sidebar.MenuButton icon={houseIcon} active>Home</Sidebar.MenuButton>
            <Sidebar.MenuButton icon={chartIcon}>Analytics</Sidebar.MenuButton>
          </Sidebar.Menu>
        </Sidebar.Group>
      </Sidebar.Content>
    {/if}
    <Sidebar.Footer class="!px-[11px]">
      <Sidebar.Trigger />
    </Sidebar.Footer>
  </Sidebar>
  <main class="flex-1">Content</main>
</Sidebar.Provider>
