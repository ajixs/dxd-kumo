<script>
  import { cn } from '../../utils/cn.js';

  /**
   * TableOfContents.Title — 1:1 port of upstream `TableOfContentsTitle`.
   * Optional uppercase heading above the list, rendered as a `<p>`.
   */
  let {
    children,
    className = undefined,
    ...rest
  } = $props();
</script>

<p class={cn("mb-3 text-xs font-semibold tracking-wide text-kumo-subtle uppercase", className)} {...rest}>
  {#if children}
    {@render children()}
  {/if}
</p>
