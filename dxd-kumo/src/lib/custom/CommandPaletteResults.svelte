<script>
  // CommandPaletteResults — render-prop iterator untuk groups (wrap AutocompleteList).
  import { cn } from '../../utils/cn.js';
  import AutocompleteList from './AutocompleteList.svelte';

  let {
    items = undefined,
    render = undefined,
    children,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const classes = $derived(cn('space-y-3', klass, className));
</script>

<AutocompleteList {items} {render} class={classes} {...rest}>
  {#if children}
    {@render children()}
  {/if}
</AutocompleteList>
