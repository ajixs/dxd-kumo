<script>
  import { CodeHighlighted } from '@dxd/kumo';

  let { code, lang = 'ts' } = $props();
</script>

<CodeHighlighted {code} {lang} showCopyButton />
