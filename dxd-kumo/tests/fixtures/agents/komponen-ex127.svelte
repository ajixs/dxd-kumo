<script>
  import { TableOfContents } from '@dxd/kumo';

  const headings = ['Introduction', 'Installation', 'Usage'];
  let active = $state('Introduction');
</script>

<TableOfContents>
  <TableOfContents.Title>On this page</TableOfContents.Title>
  <TableOfContents.List>
    {#each headings as heading (heading)}
      <TableOfContents.Item
        active={heading === active}
        onclick={() => (active = heading)}
        class="cursor-pointer"
      >{heading}</TableOfContents.Item>
    {/each}
  </TableOfContents.List>
</TableOfContents>
