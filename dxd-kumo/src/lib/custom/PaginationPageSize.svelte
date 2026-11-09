<script>
  // Pagination.PageSize — 1:1 port of upstream PaginationPageSize.
  // Renders a "Per page:" label plus a Kumo Select of page size options.
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import {
    DEFAULT_PAGE_SIZE_OPTIONS,
    PAGINATION_CONTEXT_KEY,
  } from './pagination-variants.js';
  import Select from './Select.svelte';
  import SelectOption from './SelectOption.svelte';

  let {
    value,
    onChange,
    options = DEFAULT_PAGE_SIZE_OPTIONS,
    label = 'Per page:',
    class: klass = '',
    className = '',
  } = $props();

  const ctx = getContext(PAGINATION_CONTEXT_KEY);
  if (!ctx) {
    throw new Error(
      'Pagination compound components must be used within a Pagination component',
    );
  }
</script>

<div
  data-slot="pagination-page-size"
  class={cn('flex items-center gap-2', klass, className)}
>
  {#if label}
    {#if typeof label === 'string'}
      <span class="text-sm text-kumo-subtle max-sm:sr-only">{label}</span>
    {:else}
      {@render label()}
    {/if}
  {/if}
  <Select
    aria-label={ctx.labels().pageSize}
    {value}
    onValueChange={(v) => onChange(v)}
  >
    {#each options as size (size)}
      <SelectOption value={size}>{size}</SelectOption>
    {/each}
  </Select>
</div>
