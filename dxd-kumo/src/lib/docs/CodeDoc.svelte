<script>
  import Code from '../custom/code-compound.js';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const barrelCode = `import { Code } from '@dxd/kumo';`;
  const granularCode = `import { Code } from '@dxd/kumo/components/code';`;
  const usageCode = `<script>
  import { Code } from '@dxd/kumo';
<\/script>

<Code code="const x = 1;" lang="ts" />`;
  const blockCode = `<script>
  import { Code } from '@dxd/kumo';
<\/script>

<Code.Block code="const greeting = 'Hello!';" lang="tsx" />`;
  const jsonCode = `{ name: 'kumo', version: '1.0' }`;
  const cssCode = `.button { color: red; }`;
  const langCode = `<script>
  import { Code } from '@dxd/kumo';

  const jsonCode = "{ name: 'kumo', version: '1.0' }";
  const cssCode = '.button { color: red; }';
<\/script>

<Code code="npm install kumo" lang="bash" />
<Code code={jsonCode} lang="jsonc" />
<Code code={cssCode} lang="css" />`;
</script>

<h1>Code</h1>
<p>Simple code display without syntax highlighting. Deprecated — use <code>CodeHighlighted</code> for highlighted code.</p>

<h2>Basic Usage</h2>
<ComponentExample code={usageCode} controlled>
  <Code code="const x = 1;" lang="ts" />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Examples</h2>

<h3>Basic</h3>
<ComponentExample code={usageCode} controlled>
  <Code code="const x = 1;" lang="ts" />
</ComponentExample>

<h3>Code Block</h3>
<p>Use <code>Code.Block</code> for code in a bordered container with surface background.</p>
<ComponentExample code={blockCode} controlled>
  <Code.Block code="const greeting = 'Hello!';" lang="tsx" />
</ComponentExample>

<h3>Language Variants</h3>
<p>Supported languages: <code>ts</code>, <code>tsx</code>, <code>jsonc</code>, <code>bash</code>, <code>css</code>.</p>
<ComponentExample code={langCode} controlled>
  <Code code="npm install kumo" lang="bash" />
  <Code code={jsonCode} lang="jsonc" />
  <Code code={cssCode} lang="css" />
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Code" />
<PropsTable component="CodeBlock" />
