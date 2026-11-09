<script>
  // Pagination root — 1:1 port of upstream
  // packages/kumo/src/components/pagination/pagination.tsx (PaginationRoot).
  //
  // Supports both the compound component API (children snippet:
  // Pagination.Info / Pagination.PageSize / Pagination.Controls /
  // Pagination.Separator) and the deprecated legacy API (no children:
  // renders info text + controls).
  //
  // Svelte notes:
  // - React Context is replaced by Svelte context (setContext).
  // - The editing page input state lives here so Pagination.Controls and
  //   the rest of the tree share one source of truth.
  // - React "render prop" children (Pagination.Info / legacy `text`) are
  //   exposed as function props (`render` / `text`) that may return a
  //   string or a Svelte snippet node.
  import { setContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import {
    DEFAULT_LABELS,
    KUMO_PAGINATION_DEFAULT_VARIANTS,
    PAGINATION_CONTEXT_KEY,
  } from './pagination-variants.js';
  import PaginationControls from './PaginationControls.svelte';
  let {
    // Controlled current page (1-indexed).
    page = 1,
    perPage = undefined,
    totalCount = undefined,
    hasNextPage = undefined,
    setPage,
    // Compound children snippet. When present the compound layout is used.
    children = undefined,
    // Legacy API (deprecated): controls variant + render-prop text.
    controls = KUMO_PAGINATION_DEFAULT_VARIANTS.controls,
    text = undefined,
    labels: labelsProp = undefined,
    class: klass = '',
    className = '',
  } = $props();

  const hasChildren = $derived(Boolean(children));

  // Merge provided labels with defaults.
  const labels = $derived({ ...DEFAULT_LABELS, ...labelsProp });

  // The page number being typed into the input (kept as a string so the
  // user can type freely until they commit).
  let editingPage = $state(String(page));
  const setEditingPage = (value) => {
    editingPage = value;
  };

  // Keep the editing input in sync when the controlled page changes.
  $effect(() => {
    editingPage = String(page);
  });

  const pageShowingRange = $derived.by(() => {
    let lower = page * (perPage ?? 1) - (perPage ?? 0) + 1;
    let upper = Math.min(page * (perPage ?? 0), totalCount ?? 0);

    if (Number.isNaN(lower)) lower = 0;
    if (Number.isNaN(upper)) upper = 0;

    return `${lower}-${upper}`;
  });

  const maxPage = $derived.by(() => {
    // An empty result set still has a single (empty) page
    return Math.max(Math.ceil((totalCount ?? 1) / (perPage ?? 1)), 1);
  });

  setContext(PAGINATION_CONTEXT_KEY, {
    page: () => page,
    perPage: () => perPage,
    totalCount: () => totalCount,
    hasNextPage: () => hasNextPage,
    maxPage: () => maxPage,
    pageShowingRange: () => pageShowingRange,
    setPage,
    editingPage: () => editingPage,
    setEditingPage,
    labels: () => labels,
  });

  // Legacy mode: default "Showing X-Y of Z" text (or the `text` render prop).
  const legacyContent = $derived.by(() => {
    if (text) {
      return text({ page, perPage, totalCount, pageShowingRange });
    }
    if (totalCount && totalCount > 0) {
      return { showing: true };
    }
    return null;
  });
</script>

<div
  data-slot="pagination"
  class={cn(
    // One row keeps the bar tight; the Info section shrinks and truncates so
    // the whole layout always fits in one line.
    'flex w-full flex-nowrap items-center gap-2 min-w-0',
    klass,
    className,
  )}
>
  {#if hasChildren}
    {@render children()}
  {:else}
    <div
      aria-live="polite"
      aria-atomic="true"
      data-slot="pagination-info"
      class="grow text-sm text-kumo-subtle"
    >
      {#if legacyContent?.showing}
        Showing <span class="tabular-nums">{pageShowingRange}</span> of
        <span class="tabular-nums">{totalCount}</span>
      {:else if legacyContent}
        {legacyContent}
      {/if}
    </div>
    <PaginationControls {controls} />
  {/if}
</div>
