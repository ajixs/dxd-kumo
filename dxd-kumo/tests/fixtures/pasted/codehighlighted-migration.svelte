<script>
  // Before — CodeBlock renders unhighlighted text.
  import { CodeBlock } from '@dxd/kumo';
  // After — CodeHighlighted adds Shiki highlighting.
  import { CodeHighlighted } from '@dxd/kumo';
</script>

<CodeBlock code="const x = 1;" lang="ts" />
<CodeHighlighted code="const x = 1;" lang="ts" />
