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

<!--
  Measured in the browser: all five `lang` variants render identically. Every
  entry in KUMO_CODE_VARIANTS.lang has `classes: ''`, so `lang` contributes
  nothing to the class string, and the three demos below share the same computed
  colour and font. The prop is accepted so a call site can be switched to
  CodeHighlighted without touching markup — that is where `lang` selects a real
  grammar (CODE_LANG_MAP -> shiki). Saying "supported languages" without that
  context reads as "this changes the rendering", which is false.
-->
<div class="my-4 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">Note for this port:</strong> in <code>Code</code>, the
  <code>lang</code> prop has <strong>no visual effect</strong>. All five variants carry an empty
  class string, so the three examples below render identically — same colour, same font, no
  token colouring. The prop exists so you can swap <code>Code</code> for
  <code>CodeHighlighted</code> without rewriting call sites; <code>lang</code> only selects a
  real grammar there. If you want the languages to look different, use
  <code>CodeHighlighted</code>.
</div>
<ComponentExample code={langCode} controlled>
  <Code code="npm install kumo" lang="bash" />
  <Code code={jsonCode} lang="jsonc" />
  <Code code={cssCode} lang="css" />
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Code" />
<PropsTable component="CodeBlock" />
