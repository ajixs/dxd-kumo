<script>
  import { CommandPalette } from '@dxd/kumo';

  const items = [{ id: '1', title: 'Create Project' }];

  let open = $state(false);
  let search = $state('');
  let loading = $state(false);

  async function openAndFetch() {
    open = true;
    loading = true;
    await new Promise((r) => setTimeout(r, 1500)); // ganti dengan fetch-mu
    loading = false;
  }
</script>

<button onclick={openAndFetch}>Open</button>

<CommandPalette.Root
  bind:open
  items={loading ? [] : items}
  bind:value={search}
  itemToStringValue={(item) => item.title}
  getSelectableItems={(items) => items}
>
  <CommandPalette.Input placeholder="Search..." />
  <CommandPalette.List>
    {#if loading}
      <CommandPalette.Loading />
    {:else}
      <CommandPalette.Results>
        {#snippet render(item)}
          <CommandPalette.Item value={item} onClick={() => (open = false)}>
            {item.title}
          </CommandPalette.Item>
        {/snippet}
      </CommandPalette.Results>
      <CommandPalette.Empty>No results found</CommandPalette.Empty>
    {/if}
  </CommandPalette.List>
</CommandPalette.Root>
