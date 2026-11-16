<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = 'const ready = true;';
</script>

<!-- There is no provider in this port, so pass the labels per instance.
     Defaults are copy: 'Copy code' and copied: 'Copied!'. -->
<CodeHighlighted
  code={code}
  lang="tsx"
  showCopyButton
  labels={{ copy: 'Copier', copied: 'Copié !' }}
/>
