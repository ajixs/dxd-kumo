<script>
  import { Code } from '@dxd/kumo';

  const jsonCode = "{ name: 'kumo', version: '1.0' }";
  const cssCode = '.button { color: red; }';
</script>

<Code code="npm install kumo" lang="bash" />
<Code code={jsonCode} lang="jsonc" />
<Code code={cssCode} lang="css" />
