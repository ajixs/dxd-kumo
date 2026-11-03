<script>
  import Snippet from './Snippet.svelte';
  import { parseSnippetComponents } from './parse-snippet.js';

  let { code = '', lang = 'svelte', editable = true, controlled = false, children } = $props();
  let draft = $state(code);
  let parsed = $derived(parseSnippetComponents(draft));

  function updateDraft(value) {
    draft = value;
  }
</script>

<div class="not-prose component-example">
  <div class="component-preview">
    {#if children}
      {#key controlled ? draft : 'static'}
        {@render children({ parsed, source: draft, controlled })}
      {/key}
    {/if}
  </div>
  <div class="component-example-code">
    <Snippet code={draft} {lang} {editable} onDraftChange={updateDraft} />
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
