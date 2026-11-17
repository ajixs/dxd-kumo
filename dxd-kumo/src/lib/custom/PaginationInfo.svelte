<script>
  // Pagination.Info — 1:1 port of upstream PaginationInfo.
  // React render-prop children are exposed as a `render` function prop
  // (may return a string or a Svelte snippet node).
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import { PAGINATION_CONTEXT_KEY } from './pagination-variants.js';

  let {
    render = undefined,
    children = undefined,
    class: klass = '',
    className = '',
  } = $props();

  const ctx = getContext(PAGINATION_CONTEXT_KEY);
  if (!ctx) {
    throw new Error(
      'Pagination compound components must be used within a Pagination component',
    );
  }

  // Render-prop result: string or snippet node.
  const rendered = $derived.by(() => {
    if (!render) return undefined;
    const result = render({
      page: ctx.page(),
      perPage: ctx.perPage(),
      totalCount: ctx.totalCount(),
      pageShowingRange: ctx.pageShowingRange(),
    });
    return result;
  });
</script>

<!--
  aria-live/aria-atomic are a deliberate addition. The built-in info slot inside
  <Pagination> carries them (upstream pagination.tsx:635-636), but the compound
  <Pagination.Info> does not — not here and not upstream. That means the same
  page announces its range when you use the shorthand and goes silent when you
  compose the parts, which is the only way to use the page-size selector, the
  custom layout or the dropdown selector. Screen reader users lose the update on
  exactly the demos that need it most.
-->
<div
  data-slot="pagination-info"
  aria-live="polite"
  aria-atomic="true"
  class={cn('text-sm text-kumo-subtle min-w-0 max-sm:truncate', klass, className)}
>
  {#if render}
    {#if typeof rendered === 'string'}
      {rendered}
    {:else if rendered}
      {@render rendered()}
    {/if}
  {:else if children}
    {@render children()}
  {:else if ctx.totalCount() > 0}
    Showing <span class="tabular-nums">{ctx.pageShowingRange()}</span> of
    <span class="tabular-nums">{ctx.totalCount()}</span>
  {/if}
</div>
