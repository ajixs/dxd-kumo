<script>
  import { TableOfContents } from '@dxd/kumo';

  const items = ['Introduction', 'Installation', 'Usage'];
  let clicked = $state(null);
</script>

<div class="min-w-48">
  <div class="space-y-3">
    <TableOfContents>
      <TableOfContents.List>
        {#each items as text (text)}
          <TableOfContents.Item
            active={text === 'Introduction'}
            onclick={() => (clicked = text)}
          >
            {text}
            {#snippet render({ props, children })}
              <button {...props} type="button">{@render children?.()}</button>
            {/snippet}
          </TableOfContents.Item>
        {/each}
      </TableOfContents.List>
    </TableOfContents>
    {#if clicked}
      <p class="text-xs text-kumo-subtle">Clicked: {clicked}</p>
    {/if}
  </div>
</div>
