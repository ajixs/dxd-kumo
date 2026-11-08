<script>
  // AutocompleteEmpty — port of upstream Autocomplete.Empty.
  // Rendered only when no item passes the filter.
  // Upstream parity: passthrough Base UI Empty (same styling as Combobox.Empty).
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';

  let { children, class: klass = '', className = '', ...rest } = $props();

  const ctx = getContext('kumo-autocomplete') ?? {};
  // Mark that the Empty part exists → Content does not auto-hide on an empty list.
  $effect(() => {
    ctx.hasEmpty = true;
    return () => {
      ctx.hasEmpty = false;
    };
  });
  const visible = $derived.by(() => {
    const list = ctx.rawItems ?? [];
    return ctx.filterItems ? ctx.filterItems(list) : list;
  });

  const classes = $derived(
    cn(
      'mx-1.5 shrink-0 px-4 py-2 text-[0.925rem] leading-4 text-kumo-subtle empty:m-0 empty:p-0',
      klass,
      className,
    ),
  );
</script>

{#if visible.length === 0}
  <div class={classes} data-kumo-component="Autocomplete" data-kumo-part="empty" {...rest}>
    {#if children}
      {@render children()}
    {:else}
      No results found.
    {/if}
  </div>
{/if}
