<script>
  import { TableOfContents, useTableOfContentsActiveId } from '@dxd/kumo';

  const headings = [
    { slug: 'introduction', text: 'Introduction' },
    { slug: 'usage', text: 'Usage' },
    { slug: 'api-reference', text: 'API Reference' },
  ];

  let container = $state(null);

  const toc = useTableOfContentsActiveId({
    ids: headings.map((h) => h.slug),
    offset: 64,
    root: () => container,
  });
</script>

<TableOfContents>
  <TableOfContents.Title>On this page</TableOfContents.Title>
  <TableOfContents.List>
    {#each headings as h (h.slug)}
      <TableOfContents.Item
        href={'#' + h.slug}
        active={toc.activeId === h.slug}
        onclick={() => toc.selectSection(h.slug)}
      >{h.text}</TableOfContents.Item>
    {/each}
  </TableOfContents.List>
</TableOfContents>
