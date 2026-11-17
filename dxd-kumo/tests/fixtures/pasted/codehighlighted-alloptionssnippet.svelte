<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = `const answer = 42;
const doubled = answer * 2;
console.log(doubled);`;
</script>

<CodeHighlighted
  {code}
  lang="ts"
  showLineNumbers
  showCopyButton
  highlightLines={[2]}
/>
