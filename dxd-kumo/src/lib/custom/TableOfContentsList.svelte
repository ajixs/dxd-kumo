<script>
  import { cn } from '../../utils/cn.js';

  /**
   * TableOfContents.List — 1:1 port of upstream `TableOfContentsList`.
   * List container with the left border rail.
   */
  let {
    children,
    className = undefined,
    class: klass = undefined,
    ...rest
  } = $props();
</script>

<ul class={cn("flex flex-col gap-2 border-l-2 border-kumo-hairline", className, klass)} {...rest}>
  {#if children}
    {@render children()}
  {/if}
</ul>
