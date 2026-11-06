<script>
  import CodeHighlighted from '../custom/CodeHighlighted.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const basicCode = `const greeting: string = 'Hello, Kumo!';\nconsole.log(greeting);`;
  const typeScriptCode = `interface User {\n  id: string;\n  name: string;\n}\n\nasync function fetchUser(id: string): Promise<User> {\n  const response = await fetch(\`/api/users/\${id}\`);\n  return response.json();\n}`;
  const reactCode = `import { useState } from 'react';\n\nexport function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>\n    Count: {count}\n  </button>;\n}`;
  const bashCode = `# Install Kumo\nnpm install @dxd/kumo\n\n# Start the development server\nnpm run dev`;
  const jsonCode = `{\n  "name": "@dxd/kumo",\n  "version": "1.0.0",\n  "highlighting": true\n}`;
  const cssCode = `.button {\n  background: var(--color-brand);\n  border-radius: 0.5rem;\n  padding: 0.5rem 1rem;\n}`;
  const lineCode = `function processData(items: string[]) {\n  const filtered = items.filter(Boolean);\n  const transformed = filtered.map((item) => item.toUpperCase());\n  return transformed.toSorted();\n}`;
  const plainCode = `type Options = {\n  enabled: boolean;\n  target: string;\n};\n\nconst options = {\n  enabled: true,\n  target: '#preview',\n} satisfies Options;`;
  const installCode = `import { CodeHighlighted } from '@dxd/kumo';\n\n<CodeHighlighted\n  code={source}\n  lang="ts"\n/>`;
</script>

<h1>CodeHighlighted</h1>
<p>Shiki-powered syntax highlighting for source code with lazy loading, light/dark themes, line numbers, highlighted lines, and copying.</p>

<h2>Overview</h2>
<p>
  <code>CodeHighlighted</code> renders syntax-highlighted code using the shared lazy Shiki highlighter.
  Supported blocks use the same Kumo surface as <code>Code.Block</code>, while
  <code>variant="plain"</code> removes the outer surface for embedded code.
</p>

<h2>Installation</h2>
<p>Import the component from the Kumo entry point:</p>
<Snippet code={installCode} lang="svelte" />
<p class="text-kumo-subtle">The highlighter is loaded lazily and shared by highlighted code and documentation snippets.</p>

<h2>Basic Usage</h2>
<ComponentExample code={`<CodeHighlighted code={code} lang="ts" showLineNumbers showCopyButton />`} controlled>
  <CodeHighlighted code={basicCode} lang="ts" showLineNumbers showCopyButton />
</ComponentExample>

<h2>Examples</h2>
<h3>Languages</h3>
<p>Use the language identifier that matches the source code. The local Svelte port supports the languages below.</p>

<h4>TypeScript</h4>
<ComponentExample code={`<CodeHighlighted code={code} lang="ts" />`} controlled>
  <CodeHighlighted code={typeScriptCode} lang="ts" />
</ComponentExample>

<h4>React / TSX</h4>
<ComponentExample code={`<CodeHighlighted code={code} lang="tsx" />`} controlled>
  <CodeHighlighted code={reactCode} lang="tsx" />
</ComponentExample>

<h4>Bash / Shell</h4>
<ComponentExample code={`<CodeHighlighted code={code} lang="bash" />`} controlled>
  <CodeHighlighted code={bashCode} lang="bash" />
</ComponentExample>

<h4>JSON</h4>
<ComponentExample code={`<CodeHighlighted code={code} lang="json" />`} controlled>
  <CodeHighlighted code={jsonCode} lang="json" />
</ComponentExample>

<h4>CSS</h4>
<ComponentExample code={`<CodeHighlighted code={code} lang="css" />`} controlled>
  <CodeHighlighted code={cssCode} lang="css" />
</ComponentExample>

<h3>Highlight Lines</h3>
<p>Highlight selected one-based lines with <code>highlightLines</code>.</p>
<ComponentExample code={`<CodeHighlighted code={code} lang="ts" highlightLines={[3]} />`} controlled>
  <CodeHighlighted code={lineCode} lang="ts" highlightLines={[3]} />
</ComponentExample>

<h3>Line Numbers</h3>
<p>Set <code>showLineNumbers</code> to display one-based line numbers beside the code.</p>
<ComponentExample code={`<CodeHighlighted code={code} lang="ts" showLineNumbers />`} controlled>
  <CodeHighlighted code={lineCode} lang="ts" showLineNumbers />
</ComponentExample>

<h3>Copy Button</h3>
<p>Set <code>showCopyButton</code> to provide an accessible copy action.</p>
<ComponentExample code={`<CodeHighlighted code={code} lang="bash" showCopyButton />`} controlled>
  <CodeHighlighted code={bashCode} lang="bash" showCopyButton />
</ComponentExample>

<h3>Plain</h3>
<p>
  Use <code>variant="plain"</code> when the highlighted code is already inside another surface.
</p>
<ComponentExample code={`<CodeHighlighted code={code} lang="ts" variant="plain" showLineNumbers />`} controlled>
  <div class="grid w-full gap-2 rounded-md border border-kumo-hairline p-2 md:grid-cols-2">
    <CodeHighlighted code={plainCode} lang="ts" variant="plain" showLineNumbers />
    <CodeHighlighted code={plainCode} lang="ts" variant="plain" highlightLines={[6, 7]} showCopyButton />
  </div>
</ComponentExample>

<h3>Full Featured</h3>
<p>Combine the options for a complete code display.</p>
<ComponentExample code={`<CodeHighlighted\n  code={code}\n  lang="ts"\n  showLineNumbers\n  showCopyButton\n  highlightLines={[2]}\n/>`} controlled>
  <CodeHighlighted code={lineCode} lang="ts" showLineNumbers showCopyButton highlightLines={[2]} />
</ComponentExample>

<h3>Shared Highlighter</h3>
<p>
  Multiple instances share one lazy highlighter. They can therefore be rendered independently
  without adding a provider component in Svelte.
</p>
<ComponentExample code={`<CodeHighlighted code={tsCode} lang="ts" />\n<CodeHighlighted code={shellCode} lang="bash" />`} controlled>
  <div class="w-full space-y-4">
    <CodeHighlighted code={basicCode} lang="ts" />
    <CodeHighlighted code={bashCode} lang="bash" />
  </div>
</ComponentExample>

<h2>Themes</h2>
<p>
  The component uses <code>github-light</code> in light mode and <code>vesper</code> in dark mode.
  The generated Shiki token colors are shared with <code>Snippet</code> so the live preview and
  code source below it do not drift.
</p>

<h2>API Reference</h2>
<PropsTable component="CodeHighlighted" />

<h2>Svelte Notes</h2>
<ul>
  <li>Use <code>class</code>, not React's <code>className</code>.</li>
  <li>Use language aliases such as <code>ts</code>, <code>js</code>, and <code>jsonc</code>.</li>
  <li>Line numbers, highlighted lines, and copy actions are optional and can be combined.</li>
  <li>The component falls back to plain rendered text while Shiki is loading or unavailable.</li>
</ul>
