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

  // Setiap snippet di bawah ini lengkap dan bisa ditempel apa adanya. Sebelumnya
  // 12 demo memakai markup telanjang tanpa <script> dan dengan variabel `code`
  // yang tidak pernah dideklarasikan, jadi menempelkannya langsung gagal dengan
  // "CodeHighlighted is not defined".
  const basicSnippet = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = \`const greeting: string = 'Hello, Kumo!';
console.log(greeting);\`;
<\/script>

<CodeHighlighted {code} lang="ts" showLineNumbers showCopyButton />`;

  const tsSnippet = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = \`interface User {
  id: string;
  name: string;
}\`;
<\/script>

<CodeHighlighted {code} lang="ts" />`;

  const tsxSnippet = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = \`export function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>
    Count: {count}
  </button>;
}\`;
<\/script>

<CodeHighlighted {code} lang="tsx" />`;

  const bashSnippet = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = \`# Install Kumo
npm install @dxd/kumo\`;
<\/script>

<CodeHighlighted {code} lang="bash" />`;

  const jsonSnippet = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = \`{
  "name": "@dxd/kumo",
  "version": "1.0.0"
}\`;
<\/script>

<CodeHighlighted {code} lang="json" />`;

  const cssSnippet = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = \`.button {
  background: var(--color-brand);
  border-radius: 0.5rem;
}\`;
<\/script>

<CodeHighlighted {code} lang="css" />`;

  const highlightLinesSnippet = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = \`function processData(items: string[]) {
  const filtered = items.filter(Boolean);
  const transformed = filtered.map((item) => item.toUpperCase());
  return transformed.toSorted();
}\`;
<\/script>

<CodeHighlighted {code} lang="ts" highlightLines={[3]} />`;

  const lineNumbersSnippet = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = \`function processData(items: string[]) {
  return items.filter(Boolean);
}\`;
<\/script>

<CodeHighlighted {code} lang="ts" showLineNumbers />`;

  const copyButtonSnippet = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = \`npm install @dxd/kumo\`;
<\/script>

<CodeHighlighted {code} lang="bash" showCopyButton />`;

  const plainVariantSnippet = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = \`const answer = 42;\`;
<\/script>

<CodeHighlighted {code} lang="ts" variant="plain" showLineNumbers />`;

  const allOptionsSnippet = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = \`const answer = 42;
const doubled = answer * 2;
console.log(doubled);\`;
<\/script>

<CodeHighlighted
  {code}
  lang="ts"
  showLineNumbers
  showCopyButton
  highlightLines={[2]}
/>`;

  const mixedSnippet = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const tsCode = \`const answer = 42;\`;
  const shellCode = \`npm run build\`;
<\/script>

<CodeHighlighted code={tsCode} lang="ts" />
<CodeHighlighted code={shellCode} lang="bash" />`;

  const plainCode = `type Options = {\n  enabled: boolean;\n  target: string;\n};\n\nconst options = {\n  enabled: true,\n  target: '#preview',\n} satisfies Options;`;
  const installCode = `<script>
  import { CodeHighlighted } from '@dxd/kumo';
<\/script>

<CodeHighlighted code="const answer = 42;" lang="ts" />`;

  // Custom Highlight Color demo: the inline var on the wrapper cascades into
  // `.kumo-shiki` via the doc-level rule below, overriding the component default.
  const customHighlightDemo = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = ['const a = 1;', 'const b = 2;', 'const c = 3;'].join('\\n');
<\/script>

<div style="--kumo-code-highlight-bg: #8b5cf6">
  <CodeHighlighted {code} lang="ts" highlightLines={[3]} />
</div>`;

  // Upstream React/TSX snippets, kept verbatim (port of code-highlighted.mdx).
  const serverOneOffCode = `<!-- Prerendered by SvelteKit at build time. The highlighter is
     shared and lazy, so the block renders highlighted without shipping
     Shiki to the client beyond the first use. -->
<script>
  import { CodeHighlighted } from '@dxd/kumo';
<\/script>

<CodeHighlighted code="const x = 1;" lang="ts" />`;
  const serverReusableCode = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const component = 'export const Answer = 42;';
  const command = 'npm run build';
<\/script>

<!-- Every instance shares the same highlighter, so repeated blocks cost
     one Shiki load, not one per block. -->
<CodeHighlighted code={component} lang="tsx" />
<CodeHighlighted code={command} lang="bash" />`;
  const customHookCode = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  let { code, lang = 'ts' } = $props();
<\/script>

<!-- Wrap the component when you need your own shell. It already renders
     plain text while Shiki loads, then swaps in the highlighted output. -->
<div class="my-code-shell">
  <CodeHighlighted {code} {lang} variant="plain" />
</div>`;
  const i18nCode = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = 'const ready = true;';
<\/script>

<!-- There is no provider in this port, so pass the labels per instance.
     Defaults are copy: 'Copy code' and copied: 'Copied!'. -->
<CodeHighlighted
  code={code}
  lang="tsx"
  showCopyButton
  labels={{ copy: 'Copier', copied: 'Copié !' }}
/>`;
  const nextJsCode = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  let { source } = $props();
<\/script>

<!-- No provider, no app-root wiring: Shiki loads on first mount and the
     instance is shared for the rest of the session. -->
<CodeHighlighted code={source} lang="ts" showLineNumbers />`;
  const astroCode = `<script>
  import { CodeHighlighted } from '@dxd/kumo';

  let { code, lang = 'ts' } = $props();
<\/script>

<CodeHighlighted {code} {lang} showCopyButton />`;
  const migrationCode = `<script>
  // Before — CodeBlock renders unhighlighted text.
  import { CodeBlock } from '@dxd/kumo';
  // After — CodeHighlighted adds Shiki highlighting.
  import { CodeHighlighted } from '@dxd/kumo';
<\/script>

<CodeBlock code="const x = 1;" lang="ts" />
<CodeHighlighted code="const x = 1;" lang="ts" />`;
</script>

<h1>Code Highlighted</h1>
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
<p>
  Shiki is loaded lazily the first time a <code>CodeHighlighted</code> mounts, and the
  instance is shared, so every block on the page reuses it. There is no provider to wrap
  your app in: render the component wherever you need it.
</p>
<ComponentExample code={basicSnippet} controlled>
  <CodeHighlighted code={basicCode} lang="ts" showLineNumbers showCopyButton />
</ComponentExample>

<h2>Examples</h2>
<h3>Languages</h3>
<p>Use the language identifier that matches the source code. The local Svelte port supports the languages below.</p>

<h4>TypeScript</h4>
<ComponentExample code={tsSnippet} controlled>
  <CodeHighlighted code={typeScriptCode} lang="ts" />
</ComponentExample>

<h4>React / TSX</h4>
<ComponentExample code={tsxSnippet} controlled>
  <CodeHighlighted code={reactCode} lang="tsx" />
</ComponentExample>

<h4>Bash / Shell</h4>
<ComponentExample code={bashSnippet} controlled>
  <CodeHighlighted code={bashCode} lang="bash" />
</ComponentExample>

<h4>JSON</h4>
<ComponentExample code={jsonSnippet} controlled>
  <CodeHighlighted code={jsonCode} lang="json" />
</ComponentExample>

<h4>CSS</h4>
<ComponentExample code={cssSnippet} controlled>
  <CodeHighlighted code={cssCode} lang="css" />
</ComponentExample>

<h3>Highlight Lines</h3>
<p>Highlight selected one-based lines with <code>highlightLines</code>.</p>
<ComponentExample code={highlightLinesSnippet} controlled>
  <CodeHighlighted code={lineCode} lang="ts" highlightLines={[3]} />
</ComponentExample>

<h3>Custom Highlight Color</h3>
<p>
  Customize the highlight color with the <code>--kumo-code-highlight-bg</code> CSS variable.
</p>
<ComponentExample code={customHighlightDemo} lang="svelte" controlled>
  <div class="custom-highlight-demo w-full" style="--kumo-code-highlight-bg: #8b5cf6">
    <CodeHighlighted code={lineCode} lang="ts" highlightLines={[3]} />
  </div>
</ComponentExample>

<h3>Line Numbers</h3>
<p>Set <code>showLineNumbers</code> to display one-based line numbers beside the code.</p>
<ComponentExample code={lineNumbersSnippet} controlled>
  <CodeHighlighted code={lineCode} lang="ts" showLineNumbers />
</ComponentExample>

<h3>Copy Button</h3>
<p>Set <code>showCopyButton</code> to provide an accessible copy action.</p>
<ComponentExample code={copyButtonSnippet} controlled>
  <CodeHighlighted code={bashCode} lang="bash" showCopyButton />
</ComponentExample>

<h3>Plain</h3>
<p>
  Use <code>variant="plain"</code> when the highlighted code is already inside another surface.
</p>
<ComponentExample code={plainVariantSnippet} controlled>
  <div class="grid w-full gap-2 rounded-md border border-kumo-hairline p-2 md:grid-cols-2">
    <CodeHighlighted code={plainCode} lang="ts" variant="plain" showLineNumbers />
    <CodeHighlighted code={plainCode} lang="ts" variant="plain" highlightLines={[6, 7]} showCopyButton />
  </div>
</ComponentExample>

<h3>Full Featured</h3>
<p>Combine the options for a complete code display.</p>
<ComponentExample code={allOptionsSnippet} controlled>
  <CodeHighlighted code={lineCode} lang="ts" showLineNumbers showCopyButton highlightLines={[2]} />
</ComponentExample>

<h3>Shared Provider</h3>
<p>
  Multiple instances share one lazy highlighter. They can therefore be rendered independently
  without adding a provider component in Svelte.
</p>
<ComponentExample code={mixedSnippet} controlled>
  <div class="w-full space-y-4">
    <CodeHighlighted code={basicCode} lang="ts" />
    <CodeHighlighted code={bashCode} lang="bash" />
  </div>
</ComponentExample>

<h2>Themes</h2>
<p>The component uses fixed themes so every code block in an app looks the same:</p>
<ul>
  <li><strong>Light mode:</strong> <code>github-light</code></li>
  <li><strong>Dark mode:</strong> <code>vesper</code></li>
</ul>
<p class="text-sm text-kumo-subtle">
  Theme customization is not supported. The generated token colors are shared with
  <code>Snippet</code>, so a live preview and the code shown below it never drift.
</p>

<h2>Server-Side Usage</h2>
<p>
  This port has no separate server entry point. <code>CodeHighlighted</code> renders the
  plain source first and swaps in the highlighted output once Shiki resolves, so it is safe
  to prerender: the markup is correct before hydration and no highlighting is lost.
</p>

<h4>One-off highlighting</h4>
<Snippet code={serverOneOffCode} lang="js" />

<h4>Reusable highlighter</h4>
<Snippet code={serverReusableCode} lang="js" />

<h2>Custom Hook</h2>
<p>
  There is no hook to call. When you need your own shell, wrap
  <code>CodeHighlighted</code> with <code>variant="plain"</code> so it drops the surface and
  inherits yours.
</p>
<Snippet code={customHookCode} lang="js" />

<h2>Internationalization</h2>
<p>
  Pass <code>labels</code> to each instance. Defaults are
  <code>copy: 'Copy code'</code> and <code>copied: 'Copied!'</code>.
</p>
<Snippet code={i18nCode} lang="js" />

<h2>Framework Integration</h2>
<h3>Next.js App Router</h3>
<p>
  Nothing to wire at the app root. In SvelteKit the root layout stays untouched;
  <code>CodeHighlighted</code> loads Shiki itself on first mount and shares the instance.
</p>
<Snippet code={nextJsCode} lang="svelte" />

<h3>Astro (Static)</h3>
<p>
  For a static build, prerender the block. The plain source is in the HTML, so the code is
  readable even before the highlighter runs.
</p>
<Snippet code={astroCode} lang="svelte" />

<h2>Bundle Size</h2>
<p>
  Shiki is lazy-loaded on first render. The size depends on your configuration:
</p>
<div class="not-prose overflow-x-auto">
  <table class="w-full text-sm">
    <thead>
      <tr>
        <th class="border-b border-kumo-hairline py-2 pr-4 text-left font-medium">Scenario</th>
        <th class="border-b border-kumo-hairline py-2 pr-4 text-left font-medium">Languages</th>
        <th class="border-b border-kumo-hairline py-2 pr-4 text-left font-medium">Engine</th>
        <th class="border-b border-kumo-hairline py-2 text-left font-medium">Lazy Load Size</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border-b border-kumo-hairline/50 py-2 pr-4">Minimal</td>
        <td class="border-b border-kumo-hairline/50 py-2 pr-4">tsx, json</td>
        <td class="border-b border-kumo-hairline/50 py-2 pr-4">JS</td>
        <td class="border-b border-kumo-hairline/50 py-2">~75 KB</td>
      </tr>
      <tr>
        <td class="border-b border-kumo-hairline/50 py-2 pr-4">Standard</td>
        <td class="border-b border-kumo-hairline/50 py-2 pr-4">tsx, ts, bash, json, css, yaml</td>
        <td class="border-b border-kumo-hairline/50 py-2 pr-4">JS</td>
        <td class="border-b border-kumo-hairline/50 py-2">~95 KB</td>
      </tr>
      <tr>
        <td class="py-2 pr-4">Full</td>
        <td class="py-2 pr-4">15+ languages</td>
        <td class="py-2 pr-4">WASM</td>
        <td class="py-2">~250 KB</td>
      </tr>
    </tbody>
  </table>
</div>
<p class="mt-4 text-sm text-kumo-subtle">
  Shiki is only fetched when a <code>CodeHighlighted</code> actually mounts. Apps that never
  render one pay 0 KB.
</p>

<h2>Migration from Code/CodeBlock</h2>
<p>
  The legacy <code>Code</code> and <code>CodeBlock</code> components are deprecated.
  They will be removed in v2.0.
</p>
<Snippet code={migrationCode} lang="js" />

<h2>API Reference</h2>
<h3>ShikiProvider Props</h3>
<p>
  This port has no <code>ShikiProvider</code>. The equivalent configuration is baked in, so
  there is nothing to set at the app root:
</p>
<ul>
  <li><strong>Engine:</strong> the JavaScript regex engine (<code>createJavaScriptRegexEngine</code>), no WASM download.</li>
  <li><strong>Languages:</strong> <code>svelte</code>, <code>js</code>, <code>ts</code>, <code>tsx</code>, <code>bash</code>, <code>css</code>, <code>json</code>, <code>jsonc</code>. Anything else falls back to <code>typescript</code>.</li>
  <li><strong>Labels:</strong> per instance through the <code>labels</code> prop.</li>
  <li><strong>Sharing:</strong> one highlighter instance per process, created on first use.</li>
</ul>

<h3>CodeHighlighted Props</h3>
<PropsTable component="CodeHighlighted" />

<h3>useShikiHighlighter Return Value</h3>
<p>
  There is no hook. <code>CodeHighlighted</code> owns the whole lifecycle: it renders the plain
  source while Shiki loads, then replaces it with the highlighted output, and logs to the console
  if Shiki fails so the code is still readable.
</p>
<ul>
  <li><code>highlight</code>: <code>(code, lang, options?) =&gt; string | null</code>. Returns highlighted HTML, or null if not ready</li>
  <li><code>isLoading</code>: <code>boolean</code>. True while Shiki is loading</li>
  <li><code>isReady</code>: <code>boolean</code>. True when highlight() is safe to call</li>
  <li><code>error</code>: <code>Error | null</code>. Error if Shiki initialization failed</li>
</ul>

<style>
  /* Plum the inline --kumo-code-highlight-bg var from the wrapper div into the
     component's .kumo-shiki so it overrides the component default (light + dark). */
  .custom-highlight-demo :global(.kumo-shiki) {
    --kumo-code-highlight-bg: inherit;
  }
  :global([data-mode='dark']) .custom-highlight-demo :global(.kumo-shiki) {
    --kumo-code-highlight-bg: inherit;
  }
</style>
