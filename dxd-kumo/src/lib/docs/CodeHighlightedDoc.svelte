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

  // Custom Highlight Color demo: the inline var on the wrapper cascades into
  // `.kumo-shiki` via the doc-level rule below, overriding the component default.
  const customHighlightDemo = `<div style="--kumo-code-highlight-bg: #8b5cf6">\n  <CodeHighlighted code={code} lang="ts" highlightLines={[3]} />\n</div>`;

  // Upstream React/TSX snippets, kept verbatim (port of code-highlighted.mdx).
  const serverOneOffCode = `// Next.js RSC or Astro\nimport { highlightCode } from "@cloudflare/kumo/code/server";\n\nexport default async function Page() {\n  const html = await highlightCode(\`const x = 1;\`, "typescript");\n\n  return <pre dangerouslySetInnerHTML={{ __html: html }} />;\n}`;
  const serverReusableCode = `// For multiple highlights, reuse the highlighter\nimport { createServerHighlighter } from "@cloudflare/kumo/code/server";\n\nconst highlighter = await createServerHighlighter({\n  languages: ["tsx", "bash", "json"],\n});\n\nconst html1 = highlighter.highlight(code1, "tsx");\nconst html2 = highlighter.highlight(code2, "bash");\n\nhighlighter.dispose(); // Clean up when done`;
  const customHookCode = `import { useShikiHighlighter } from "@cloudflare/kumo/code";\n\nfunction CustomCodeBlock({ code, lang }) {\n  const { highlight, isLoading, isReady, error } = useShikiHighlighter();\n\n  if (error) {\n    return <div className="text-red-500">Failed to load highlighter</div>;\n  }\n\n  if (isLoading) {\n    return (\n      <pre className="animate-pulse">\n        <code>{code}</code>\n      </pre>\n    );\n  }\n\n  const html = highlight(code, lang);\n\n  // null means highlighting failed — render plain text\n  if (html === null) {\n    return (\n      <pre>\n        <code>{code}</code>\n      </pre>\n    );\n  }\n\n  return <pre dangerouslySetInnerHTML={{ __html: html }} />;\n}`;
  const i18nCode = `// Set labels at the provider level for all code blocks\n<ShikiProvider\n  engine="javascript"\n  languages={["tsx", "bash"]}\n  labels={{ copy: "Copier", copied: "Copié!" }}\n>\n  <App />\n</ShikiProvider>\n\n// Or override at the component level\n<CodeHighlighted\n  code={code}\n  lang="tsx"\n  showCopyButton\n  labels={{ copy: "Copy code", copied: "Done!" }}\n/>`;
  const nextJsCode = `// app/providers.tsx\n"use client";\n\nimport { ShikiProvider } from "@cloudflare/kumo/code";\n\nexport function Providers({ children }) {\n  return (\n    <ShikiProvider engine="javascript" languages={["tsx", "bash", "json"]}>\n      {children}\n    </ShikiProvider>\n  );\n}\n\n// app/layout.tsx\nimport { Providers } from "./providers";\n\nexport default function RootLayout({ children }) {\n  return (\n    <html>\n      <body>\n        <Providers>{children}</Providers>\n      </body>\n    </html>\n  );\n}`;
  const astroCode = `---\n// src/components/CodeBlock.astro\nimport { highlightCode } from "@cloudflare/kumo/code/server";\n\nconst { code, lang } = Astro.props;\nconst html = await highlightCode(code, lang);\n---\n\n<div class="code-block" set:html={html} />`;
  const migrationCode = `// Before (deprecated)\nimport { Code, CodeBlock } from "@cloudflare/kumo";\n<CodeBlock code="const x = 1;" lang="ts" />\n\n// After\nimport { ShikiProvider, CodeHighlighted } from "@cloudflare/kumo/code";\n\n// Once at app root\n<ShikiProvider engine="javascript" languages={["tsx"]}>\n  <App />\n</ShikiProvider>\n\n// In components\n<CodeHighlighted code="const x = 1;" lang="tsx" />`;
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

<h3>Shared Provider</h3>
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

<h2>Server-Side Usage</h2>
<p>
  For SSR frameworks (Next.js RSC, Astro, Remix), use the server utilities to highlight at build time.
</p>

<h4>One-off highlighting</h4>
<Snippet code={serverOneOffCode} lang="js" />

<h4>Reusable highlighter</h4>
<Snippet code={serverReusableCode} lang="js" />

<h2>Custom Hook</h2>
<p>
  Use <code>useShikiHighlighter</code> for custom implementations.
  <span class="text-kumo-subtle">(Upstream React API; the Svelte port has no equivalent hook,
  the shared lazy highlighter in <code>code-highlighter.js</code> covers this role.)</span>
</p>
<Snippet code={customHookCode} lang="js" />

<h2>Internationalization</h2>
<p>
  Customize button labels at the provider level for all code blocks, or override per-component.
  In the Svelte port there is no provider; pass the <code>labels</code> prop directly to
  <code>CodeHighlighted</code> (defaults: <code>copy: 'Copy code'</code>,
  <code>copied: 'Copied!'</code>).
</p>
<Snippet code={i18nCode} lang="js" />

<h2>Framework Integration</h2>
<h3>Next.js App Router</h3>
<Snippet code={nextJsCode} lang="js" />
<p class="text-kumo-subtle">
  Svelte note: the port has no <code>ShikiProvider</code>. <code>CodeHighlighted</code> loads
  Shiki lazily on mount and is shared process-wide, so no app-level wiring is needed.
</p>

<h3>Astro (Static)</h3>
<p>
  For static sites, use server-side highlighting for zero client-side JavaScript.
</p>
<Snippet code={astroCode} lang="js" />
<p class="text-kumo-subtle">
  Svelte note: for a SvelteKit static build, run the same <code>highlightCode</code> from the
  server entry during prerendering, or keep the client-side lazy highlighter for simplicity.
</p>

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
  Teams that don't import from <code>@cloudflare/kumo/code</code> pay 0 KB.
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
  Upstream React concept. The Svelte port has no <code>ShikiProvider</code>; these props are listed
  for reference of the upstream API surface.
</p>
<ul>
  <li><code>engine</code>: <code>"javascript" | "wasm"</code> (required). JS is smaller (~50KB), WASM is more accurate (~180KB)</li>
  <li><code>languages</code>: <code>string[]</code> (required). Languages to support (e.g., <code>["tsx", "bash"]</code>)</li>
  <li><code>labels</code>: <code>&#123; copy?: string, copied?: string &#125;</code> (optional). Localized labels for copy button</li>
  <li><code>children</code>: <code>ReactNode</code> (required). App content</li>
</ul>

<h3>CodeHighlighted Props</h3>
<PropsTable component="CodeHighlighted" />

<h3>useShikiHighlighter Return Value</h3>
<p>
  Upstream React hook return shape. The Svelte port exposes the equivalent state through the shared
  lazy highlighter in <code>code-highlighter.js</code> rather than a hook.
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
