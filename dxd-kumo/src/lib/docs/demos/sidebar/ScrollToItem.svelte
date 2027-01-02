<script>
  import { Icon, Sidebar, useSidebar } from '@dxd/kumo';

  const scrollItems = Array.from({ length: 24 }, (_, i) => `Item ${i + 1}`);
</script>

{#snippet folderIcon()}<Icon name="folder" size={16} />{/snippet}

{#snippet scrollToItemButtons()}
  <!-- useSidebar() runs while Sidebar.Provider renders this snippet. -->
  {@const sidebar = useSidebar()}
  <main class="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-base text-kumo-subtle">
    <p>Scroll a tagged item into view without touching the document scroll.</p>
    <div class="flex flex-wrap justify-center gap-2">
      <button
        type="button"
        class="cursor-pointer rounded-lg border border-kumo-line bg-kumo-base px-3 py-1.5 text-sm text-kumo-default hover:bg-kumo-tint"
        onclick={() => sidebar.scrollToItem('item-0', { align: 'start' })}
      >
        First
      </button>
      <button
        type="button"
        class="cursor-pointer rounded-lg border border-kumo-line bg-kumo-base px-3 py-1.5 text-sm text-kumo-default hover:bg-kumo-tint"
        onclick={() => sidebar.scrollToItem('item-12', { align: 'center' })}
      >
        Item 13 (center)
      </button>
      <button
        type="button"
        class="cursor-pointer rounded-lg border border-kumo-line bg-kumo-base px-3 py-1.5 text-sm text-kumo-default hover:bg-kumo-tint"
        onclick={() => sidebar.scrollToItem('item-23', { align: 'end' })}
      >
        Last
      </button>
    </div>
  </main>
{/snippet}

<div class="relative h-[540px] w-full overflow-hidden rounded-lg border border-kumo-line bg-kumo-base">
  <Sidebar.Provider contained defaultOpen class="h-full min-h-0!">
    <Sidebar>
      <Sidebar.Content>
        <Sidebar.Group>
          <Sidebar.GroupLabel>Items</Sidebar.GroupLabel>
          <Sidebar.Menu>
            {#each scrollItems as item, i (item)}
              <Sidebar.MenuButton itemId={`item-${i}`} icon={folderIcon}>{item}</Sidebar.MenuButton>
            {/each}
          </Sidebar.Menu>
        </Sidebar.Group>
      </Sidebar.Content>
    </Sidebar>
    {@render scrollToItemButtons()}
  </Sidebar.Provider>
</div>
