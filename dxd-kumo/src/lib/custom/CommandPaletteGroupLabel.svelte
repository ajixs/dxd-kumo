<script>
  // CommandPaletteGroupLabel — section header text (wrap AutocompleteGroupLabel).
  import { cn } from '../../utils/cn.js';
  import AutocompleteGroupLabel from './AutocompleteGroupLabel.svelte';

  let { children, class: klass = '', className = '', ...rest } = $props();

  const classes = $derived(
    cn('mb-2 px-2 pt-1 text-xs font-semibold text-kumo-subtle', klass, className),
  );
</script>

<AutocompleteGroupLabel class={classes} {...rest}>
  {#if children}
    {@render children()}
  {/if}
</AutocompleteGroupLabel>
