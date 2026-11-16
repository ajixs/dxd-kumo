<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const component = 'export const Answer = 42;';
  const command = 'npm run build';
</script>

<!-- Every instance shares the same highlighter, so repeated blocks cost
     one Shiki load, not one per block. -->
<CodeHighlighted code={component} lang="tsx" />
<CodeHighlighted code={command} lang="bash" />
