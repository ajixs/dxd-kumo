<script>
  // Full-page host for the dashboard pages. It exists so the screens can be
  // viewed without the documentation shell: no docs sidebar, no docs header,
  // just the page at viewport size. The back link is page chrome, not part of
  // the template.
  import DashboardTemplate from './DashboardTemplate.svelte';

  let { view = 'overview' } = $props();
</script>

<DashboardTemplate fullscreen {view} />

<a
  href="/#blocks/dashboard"
  class="fixed right-3 top-3 z-50 hidden rounded-md border border-kumo-line bg-kumo-base px-2.5 py-1 text-xs font-medium text-kumo-subtle shadow-sm hover:text-kumo-default focus:outline-none focus-visible:ring-2 focus-visible:ring-kumo-brand sm:inline-flex"
>
  Back to docs
</a>
