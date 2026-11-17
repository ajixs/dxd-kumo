<script>
  // Host for the Surface audit: basic wrapper, both color variants, a caller
  // class override and the render snippet.
  import { Surface } from '../../src/lib/custom/index.js';

  let { mode = 'basic' } = $props();
</script>

{#snippet sectionSnippet({ className })}
  <section class={className}>Section content</section>
{/snippet}

{#if mode === 'basic'}
  <Surface class="rounded-lg p-4">Card content</Surface>
{:else if mode === 'colors'}
  <Surface color="primary" class="rounded-lg p-4">Primary</Surface>
  <Surface color="secondary" class="rounded-lg p-4">Secondary</Surface>
{:else if mode === 'customClass'}
  <Surface class="rounded-lg p-4">Card content</Surface>
{:else if mode === 'render'}
  <Surface render={sectionSnippet} class="rounded-lg p-6">
    Section content
  </Surface>
{/if}
