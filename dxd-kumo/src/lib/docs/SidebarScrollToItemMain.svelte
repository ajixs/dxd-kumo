<script>
  import { useSidebar } from '../custom/sidebar-context.svelte.js';

  // Demo helper: needs `useSidebar()`, so it must be a descendant of the provider.
  const sidebar = useSidebar();
</script>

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
