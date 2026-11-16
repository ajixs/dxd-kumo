<script>
  import { useSidebar } from '../custom/sidebar-context.svelte.js';

  // Demo helper: needs `useSidebar()`, so it must be a descendant of the provider.
  const sidebar = useSidebar();
  const isMobile = $derived(sidebar.isMobile);
</script>

<main class="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-base text-kumo-subtle">
  <button
    type="button"
    class="cursor-pointer rounded-lg border border-kumo-line bg-kumo-base px-3 py-1.5 text-sm text-kumo-default hover:bg-kumo-tint"
    onclick={() => sidebar.setOpenMobile(true)}
  >
    Open sidebar
  </button>
  <p>Click the button to open the mobile sheet</p>
  <p class="text-sm">Press Escape or click the backdrop to close</p>
  <p class="text-xs">isMobile: {isMobile}</p>
</main>
