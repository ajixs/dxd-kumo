<script>
  import Snippet from './Snippet.svelte';
  import Button from '../custom/Button.svelte';
  import Loader from '../custom/Loader.svelte';
  import Label from '../custom/Label.svelte';
  import Input from '../custom/Input.svelte';
  import Text from '../custom/Text.svelte';
  import Icon from '../custom/Icon.svelte';
  import Badge from '../custom/Badge.svelte';
  import Meter from '../custom/Meter.svelte';
  import {
    canRenderControlledSnippet,
    parseSnippetComponents,
  } from './parse-snippet.js';

  const COMPONENTS = { Button, Loader, Label, Input, Text, Icon, Badge, Meter };
  let { code = '', lang = 'svelte', editable = true, controlled = false, preview = true, children } = $props();
  let draft = $state('');
  $effect(() => {
    draft = code;
  });
  // eslint-svelte-disable-next-line svelte/prefer-writable-derived
  let parsed = $derived(parseSnippetComponents(draft));
  let flatEditable = $derived(
    controlled &&
      canRenderControlledSnippet(draft, parsed, new Set(Object.keys(COMPONENTS))),
  );

  function updateDraft(value) {
    draft = value;
  }
</script>

<div class="not-prose component-example">
  <div class="component-preview" class:no-preview={!preview}>
    {#if flatEditable}
      {#key draft}
        {#each parsed as item (item.component + item.text + JSON.stringify(item.props))}
          {@const DemoComponent = COMPONENTS[item.component]}
          <DemoComponent {...item.props}>{item.text}</DemoComponent>
        {/each}
      {/key}
    {:else if children}
      {@render children({ parsed, source: draft, controlled })}
    {/if}
  </div>
  <div class="component-example-code">
    <Snippet code={draft} {lang} {editable} onDraftChange={updateDraft} />
  </div>
</div>

<style>
  .component-example {
    overflow: visible;
    border-radius: 0.5rem;
    margin: 1rem 0;
    max-width: 100%;
  }
  .component-example-code {
    overflow: visible;
    max-width: 100%;
  }
  .component-preview.no-preview {
    display: none;
  }
  .component-preview {
    display: flex;
    min-height: 120px;
    align-items: center;
    justify-content: center;
    border-radius: 0.5rem 0.5rem 0 0;
    border: 1px solid var(--color-kumo-hairline);
    background: var(--color-kumo-canvas);
    padding: 1.5rem;
    gap: 0.5rem;
    flex-wrap: wrap;
  }
  /* Flex items default to min-width:auto, so intrinsically wide demos (e.g.
     tab sets) refuse to shrink below their content width and push the page
     wider than the viewport. Zeroing the min-width lets them shrink; inner
     overflow-x-auto containers then scroll on their own. */
  .component-preview > :global(*) {
    min-width: 0;
  }
  .component-example-code :global(.snippet-block) {
    margin: 0;
  }
  /* Demo code panel: flush against the preview box above (1:1 upstream
     ComponentExample.astro `pre.astro-code` override). */
  .component-example-code :global(.snippet-block pre.shiki),
  .component-example-code :global(.snippet-block pre.snippet-pre) {
    border-radius: 0 0 0.5rem 0.5rem;
    border-top: 0;
  }
</style>
