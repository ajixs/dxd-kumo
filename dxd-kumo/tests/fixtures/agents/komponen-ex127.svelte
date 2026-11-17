<script>
  import { TableOfContents } from '@dxd/kumo';
</script>

<TableOfContents.Item active>
  Introduction
  {#snippet render({ props, children })}
    <button {...props} type="button">{@render children?.()}</button>
  {/snippet}
</TableOfContents.Item>
