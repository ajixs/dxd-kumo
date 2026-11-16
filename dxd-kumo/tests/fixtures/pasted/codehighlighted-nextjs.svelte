<script>
  import { CodeHighlighted } from '@dxd/kumo';

  let { source } = $props();
</script>

<!-- No provider, no app-root wiring: Shiki loads on first mount and the
     instance is shared for the rest of the session. -->
<CodeHighlighted code={source} lang="ts" showLineNumbers />
