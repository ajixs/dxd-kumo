<script>
  // CommandPaletteGroup — pembungkus grup dengan space-y-0.5 (wrap AutocompleteGroup).
  // Menyediakan items (yang lolos filter) ke nested CommandPalette.Items via context.
  import { setContext, getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import AutocompleteGroup from './AutocompleteGroup.svelte';

  let {
    items = undefined,
    label = undefined,
    children,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const acCtx = getContext('kumo-autocomplete') ?? {};
  const visible = $derived(
    items === undefined ? undefined : (acCtx.filterItems ? acCtx.filterItems(items) : items),
  );

  setContext('kumo-command-palette-group', {
    get items() {
      return visible ?? [];
    },
  });

  const classes = $derived(cn('space-y-0.5', klass, className));
</script>

<AutocompleteGroup class={classes} {...rest}>
  {#if children}
    {@render children()}
  {/if}
</AutocompleteGroup>
