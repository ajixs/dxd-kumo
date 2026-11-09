<script>
  // Pagination.Controls — 1:1 port of upstream PaginationControls.
  // Renders first / previous / page selector / next / last buttons inside
  // an InputGroup. With unknown totals (hasNextPage without totalCount)
  // only sequential controls are shown.
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import {
    KUMO_PAGINATION_DEFAULT_VARIANTS,
    PAGINATION_CONTEXT_KEY,
    clamp,
  } from './pagination-variants.js';
  import InputGroup from './InputGroup.svelte';
  import InputGroupButton from './InputGroupButton.svelte';
  import InputGroupInput from './InputGroupInput.svelte';
  import Select from './Select.svelte';
  import SelectOption from './SelectOption.svelte';
  import Icon from './Icon.svelte';

  let {
    controls = KUMO_PAGINATION_DEFAULT_VARIANTS.controls,
    pageSelector = 'input',
    class: klass = '',
    className = '',
  } = $props();

  const ctx = getContext(PAGINATION_CONTEXT_KEY);
  if (!ctx) {
    throw new Error(
      'Pagination compound components must be used within a Pagination component',
    );
  }

  const hasKnownTotal = $derived(ctx.totalCount() != null);
  const isUnknownTotal = $derived(!hasKnownTotal && ctx.hasNextPage() !== undefined);
  const showFullControls = $derived(controls === 'full' && !isUnknownTotal);
  const isNextDisabled = $derived(
    hasKnownTotal ? ctx.page() >= ctx.maxPage() : ctx.hasNextPage() !== true,
  );

  function commitEditingPage() {
    const value = ctx.editingPage().trim();
    if (!/^\d+$/.test(value)) {
      ctx.setEditingPage(String(ctx.page()));
      return;
    }
    const clamped = clamp(Number(value), 1, ctx.maxPage());
    ctx.setPage(clamped);
    ctx.setEditingPage(String(clamped));
  }

  function handleInput(event) {
    ctx.setEditingPage(event.target.value);
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      commitEditingPage();
    }
  }
</script>

<div
  data-slot="pagination-controls"
  class={cn('flex grow flex-col items-end', klass, className)}
>
  <nav aria-label={ctx.labels().navigation}>
    <InputGroup>
      {#if showFullControls}
        <InputGroupButton
          variant="secondary"
          class="max-sm:hidden"
          aria-label={ctx.labels().firstPage}
          disabled={ctx.page() <= 1}
          onclick={() => {
            ctx.setPage(1);
            ctx.setEditingPage('1');
          }}
        >
          <Icon name="caret-double-left" size={16} />
        </InputGroupButton>
      {/if}
      <InputGroupButton
        variant="secondary"
        aria-label={ctx.labels().previousPage}
        disabled={ctx.page() <= 1}
        onclick={() => {
          const previousPage = Math.max(ctx.page() - 1, 1);
          ctx.setPage(previousPage);
          ctx.setEditingPage(String(previousPage));
        }}
      >
        <Icon name="caret-left" size={16} />
      </InputGroupButton>
      {#if showFullControls}
        {#if pageSelector === 'dropdown'}
          <Select
            aria-label={ctx.labels().pageNumber}
            class="rounded-none ring-kumo-hairline"
            value={ctx.page()}
            onValueChange={(value) => {
              const num = Number(value);
              ctx.setPage(num);
              ctx.setEditingPage(String(num));
            }}
          >
            {#each Array.from({ length: ctx.maxPage() }, (_, i) => i + 1) as p (p)}
              <SelectOption value={p}>{p}</SelectOption>
            {/each}
          </Select>
        {:else}
          <InputGroupInput
            style="width: 50px" 
            class="text-center"
            aria-label={ctx.labels().pageNumber}
            value={ctx.editingPage()}
            oninput={handleInput}
            onblur={commitEditingPage}
            onkeydown={handleKeyDown}
            autocomplete="off"
            data-1p-ignore
            data-lpignore="true"
            data-form-type="other"
          />
        {/if}
      {/if}
      <InputGroupButton
        variant="secondary"
        aria-label={ctx.labels().nextPage}
        disabled={isNextDisabled}
        onclick={() => {
          const nextPage = hasKnownTotal
            ? Math.min(ctx.page() + 1, ctx.maxPage())
            : ctx.page() + 1;
          ctx.setPage(nextPage);
          ctx.setEditingPage(String(nextPage));
        }}
      >
        <Icon name="caret-right" size={16} />
      </InputGroupButton>
      {#if showFullControls}
        <InputGroupButton
          variant="secondary"
          class="max-sm:hidden"
          aria-label={ctx.labels().lastPage}
          disabled={ctx.page() >= ctx.maxPage()}
          onclick={() => {
            ctx.setPage(ctx.maxPage());
            ctx.setEditingPage(String(ctx.maxPage()));
          }}
        >
          <Icon name="caret-double-right" size={16} />
        </InputGroupButton>
      {/if}
    </InputGroup>
  </nav>
</div>
