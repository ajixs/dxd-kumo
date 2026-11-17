<script>
  // Host that drives LayerCard's `render` branch, so the audit can assert what the
  // snippet receives. Mirrors how CommandPaletteDialog uses it.
  import LayerCard from '../../src/lib/custom/LayerCard.svelte';

  let { className = '', ...rest } = $props();
</script>

<LayerCard {className} {...rest}>
  {#snippet render({ className: computed, layered, props })}
    <section data-testid="rendered" class={computed} data-layered={layered} {...props}>
      rendered
    </section>
  {/snippet}
</LayerCard>
