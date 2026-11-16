<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = ['const a = 1;', 'const b = 2;', 'const c = 3;'].join('\\n');
</script>

<div style="--kumo-code-highlight-bg: #8b5cf6">
  <CodeHighlighted {code} lang="ts" highlightLines={[3]} />
</div>
