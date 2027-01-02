<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = `function processData(items: string[]) {
  const filtered = items.filter(Boolean);
  const transformed = filtered.map((item) => item.toUpperCase());
  return transformed.toSorted();
}`;
</script>

<CodeHighlighted {code} lang="ts" showLineNumbers showCopyButton highlightLines={[2]} />
