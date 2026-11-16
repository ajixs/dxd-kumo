<script>
  import { getSidebarCollapse } from './sidebar-collapse-context.svelte.js';

  /**
   * Trigger for a sidebar collapsible section.
   *
   * Upstream takes a `render` element and clones it, injecting
   * `aria-expanded`, `aria-controls`, `data-open` and the click handler.
   * Svelte cannot clone an arbitrary element, so the equivalent is a snippet
   * that receives those props and spreads them onto your own element
   * (accepted deviation: render props → snippets).
   *
   * The snippet is accepted as the `trigger` prop. It is also read from
   * `children` for convenience, because Svelte passes a named snippet as a
   * prop, not as `children`.
   *
   * @example
   * ```svelte
   * <Sidebar.CollapsibleTrigger>
   *   {#snippet trigger({ props })}
   *     <Sidebar.MenuButton {...props} icon={codeIcon}>
   *       Compute
   *       <Sidebar.MenuChevron />
   *     </Sidebar.MenuButton>
   *   {/snippet}
   * </Sidebar.CollapsibleTrigger>
   * ```
   */
  let {
    /** Snippet receiving `{ props }` — spread it onto the trigger element. */
    trigger = undefined,
    children = undefined,
  } = $props();

  const collapse = getSidebarCollapse();

  const renderProp = $derived(trigger ?? children);

  function handleClick(event) {
    collapse.toggle();
    return event;
  }
</script>

{@render renderProp?.({
  props: {
    'aria-expanded': collapse.isOpen,
    'aria-controls': collapse.contentId,
    'data-open': collapse.isOpen || undefined,
    onclick: handleClick,
  },
})}
