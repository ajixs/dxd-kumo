<script>
  import { TableOfContents, useTableOfContentsActiveId } from '@dxd/kumo';

  const sections = [
    { id: 'scrollspy-demo-overview', title: 'Overview' },
    { id: 'scrollspy-demo-install', title: 'Installation' },
    { id: 'scrollspy-demo-usage', title: 'Usage' },
    { id: 'scrollspy-demo-api', title: 'API' },
  ];

  let root = $state(null);

  const toc = useTableOfContentsActiveId({
    ids: sections.map((s) => s.id),
    root: () => root,
    trackHash: false,
  });

  function jump(section) {
    toc.selectSection(section.id);
    // guarded: jsdom has no scrollIntoView (same guard as TabsRoot).
    root
      ?.querySelector(`#${section.id}`)
      ?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  }
</script>

<div class="flex w-full max-w-xl gap-6">
  <div class="min-w-40">
    <TableOfContents>
      <TableOfContents.Title>On this page</TableOfContents.Title>
      <TableOfContents.List>
        {#each sections as section (section.id)}
          <TableOfContents.Item active={toc.activeId === section.id}>
            {section.title}
            {#snippet render({ props, children })}
              <button {...props} type="button" onclick={() => jump(section)}>
                {@render children?.()}
              </button>
            {/snippet}
          </TableOfContents.Item>
        {/each}
      </TableOfContents.List>
    </TableOfContents>
  </div>
  <div bind:this={root} class="h-64 flex-1 overflow-y-auto rounded-lg border border-kumo-hairline p-4">
    {#each sections as section (section.id)}
      <section>
        <h4 id={section.id} class="mb-2 scroll-mt-2 text-sm font-semibold">{section.title}</h4>
        <p class="mb-6 text-sm text-kumo-subtle">
          Scrollable placeholder copy for the {section.title} section. Scrollable placeholder copy
          for the {section.title} section. Scrollable placeholder copy for the {section.title}
          section. Scrollable placeholder copy for the {section.title} section. Scrollable
          placeholder copy for the {section.title} section. Scrollable placeholder copy for the
          {section.title} section.
        </p>
      </section>
    {/each}
    <div class="h-40"></div>
  </div>
</div>
