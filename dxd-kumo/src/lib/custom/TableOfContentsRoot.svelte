<script>
  import { cn } from '../../utils/cn.js';

  /**
   * TableOfContents (Root) — 1:1 port of upstream `TableOfContentsRoot`.
   * Plain `<nav>` with a default `aria-label`; consumers own the class.
   */
  let {
    children,
    className = undefined,
    "aria-label": ariaLabel = "Table of contents",
    ...rest
  } = $props();
</script>

<nav aria-label={ariaLabel} class={cn(className)} {...rest}>
  {#if children}
    {@render children()}
  {/if}
</nav>
