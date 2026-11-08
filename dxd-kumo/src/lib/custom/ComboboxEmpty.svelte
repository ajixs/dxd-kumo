<script>
  // ComboboxEmpty — port dari upstream Combobox.Empty (combobox.tsx:450-460).
  // Hanya dirender bila tidak ada item yang lolos filter (parity Base UI Empty).
  //
  // Live parity: mx-1.5 px-4 py-2 text-[0.925rem] leading-4 text-kumo-subtle.
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';

  let { children, class: klass = '', className = '', ...rest } = $props();

  const ctx = getContext('kumo-combobox') ?? {};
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
  <div class={classes} data-kumo-component="Combobox" data-kumo-part="empty" {...rest}>
    {#if children}
      {@render children()}
    {:else}
      No labels found.
    {/if}
  </div>
{/if}
