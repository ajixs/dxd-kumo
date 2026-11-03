<script>
  import Snippet from './Snippet.svelte';

  let { code = '', lang = 'svelte', editable = true, children } = $props();
</script>

<div class="not-prose component-example">
  <div class="component-preview">
    {#if children}{@render children()}{/if}
  </div>
  <div class="component-example-code">
    <Snippet {code} {lang} {editable} />
  </div>
</div>

<style>
  .component-example {
    overflow: hidden;
    border-radius: 0.5rem;
    margin: 1rem 0;
  }
  .component-preview {
    display: flex;
    min-height: 120px;
    align-items: center;
    justify-content: center;
    border-radius: 0.5rem 0.5rem 0 0;
    border: 1px solid var(--color-kumo-hairline);
    border-bottom: 0;
    background: var(--color-kumo-canvas);
    padding: 1.5rem;
    gap: 0.5rem;
    flex-wrap: wrap;
  }
  .component-example-code :global(.snippet-block) {
    margin: 0;
  }
  .component-example-code :global(.snippet-block pre) {
    border-radius: 0 0 0.5rem 0.5rem;
    border-top: 0;
  }
</style>
