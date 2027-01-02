<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = `function processData(items: string[]) {
  const filtered = items.filter(Boolean);
  const transformed = filtered.map((item) => item.toUpperCase());
  return transformed.toSorted();
}`;
</script>

<div class="custom-highlight-demo w-full" style="--kumo-code-highlight-bg: #8b5cf6">
  <CodeHighlighted {code} lang="ts" highlightLines={[3]} />
</div>

<style>
  /* Plum the inline --kumo-code-highlight-bg var from the wrapper div into the
     component's .kumo-shiki so it overrides the component default (light + dark). */
  .custom-highlight-demo :global(.kumo-shiki) {
    --kumo-code-highlight-bg: inherit;
  }
  :global([data-mode='dark']) .custom-highlight-demo :global(.kumo-shiki) {
    --kumo-code-highlight-bg: inherit;
  }
</style>
