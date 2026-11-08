<script>
  // CommandPaletteEmpty — empty state (wrap AutocompleteEmpty + div padding).
  import AutocompleteEmpty from './AutocompleteEmpty.svelte';

  let { children, class: klass = '', className = '', ...rest } = $props();
</script>

<AutocompleteEmpty class={klass} className={className} {...rest}>
  <div class="p-8 text-center">
    <p class="text-kumo-subtle">
      {#if children}
        {@render children()}
      {:else}
        No results found
      {/if}
    </p>
  </div>
</AutocompleteEmpty>
