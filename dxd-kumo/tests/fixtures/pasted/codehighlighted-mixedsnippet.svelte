<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const tsCode = `const answer = 42;`;
  const shellCode = `npm run build`;
</script>

<CodeHighlighted code={tsCode} lang="ts" />
<CodeHighlighted code={shellCode} lang="bash" />
