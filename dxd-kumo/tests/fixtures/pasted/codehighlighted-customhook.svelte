<script>
  import { CodeHighlighted } from '@dxd/kumo';

  let { code, lang = 'ts' } = $props();
</script>

<!-- Wrap the component when you need your own shell. It already renders
     plain text while Shiki loads, then swaps in the highlighted output. -->
<div class="my-code-shell">
  <CodeHighlighted {code} {lang} variant="plain" />
</div>
