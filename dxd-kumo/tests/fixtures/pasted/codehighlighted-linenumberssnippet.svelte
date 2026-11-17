<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = `function processData(items: string[]) {
  return items.filter(Boolean);
}`;
</script>

<CodeHighlighted {code} lang="ts" showLineNumbers />
