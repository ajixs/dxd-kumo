<script>
  import Snippet from './Snippet.svelte';

  const buildCode = `pnpm --filter @cloudflare/kumo-figma build`;
  const envCopyCode = `cp packages/kumo-figma/scripts/.env.example packages/kumo-figma/scripts/.env`;
  const envCode = `# packages/kumo-figma/scripts/.env

FIGMA_TOKEN=figd_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
FIGMA_FILE_KEY=sKKZc6pC6W1TtzWBLxDGSU
FIGMA_COLLECTION_NAME=kumo-colors`;
  const syncCode = `pnpm --filter @cloudflare/kumo-figma figma:sync`;
  const workflowCode = `# 1. Make changes to Kumo components

# ...edit packages/kumo/src/components/...

# 2. Regenerate component registry

pnpm --filter @cloudflare/kumo codegen:registry

# 3. Sync tokens to Figma (if colors changed)

pnpm --filter @cloudflare/kumo-figma figma:sync

# 4. Build the plugin

pnpm --filter @cloudflare/kumo-figma build

# 5. Run in Figma: Plugins > Development > Kumo UI Kit Generator`;
  const troubleSyncCode = `pnpm --filter @cloudflare/kumo-figma figma:sync`;
</script>

<h1>Figma Resources</h1>
<p>Generate Figma components from Kumo definitions using the Figma plugin.</p>

<!--
  THE WHOLE PAGE IS UNRUNNABLE HERE, AND IT NEVER SAID SO.

  Measured against this package: there is no `packages/kumo-figma/`, no
  `kumo-figma` package in node_modules, no `figma:sync` script, no
  `component-registry.json`, and no `.env.example`. Every command on this page
  starts with `pnpm --filter @cloudflare/kumo-figma`, a workspace that does not
  exist in this repo (which is not a pnpm workspace at all).

  Kept verbatim for parity — it is genuinely useful if you also work in the
  upstream monorepo — but the reader has to be told up front, not after six failed
  commands. A single banner at the top is better than a warning per snippet,
  because the whole page is affected.
-->
<div class="my-6 rounded-lg border-2 border-kumo-warning-tint bg-kumo-warning-tint/40 p-4 text-sm text-kumo-default">
  <strong>This page does not apply to this package.</strong> The Figma plugin lives in
  the upstream monorepo at <code>packages/kumo-figma/</code>. It is <strong>not part of
  <code>@dxd/kumo</code></strong> and nothing on this page can be run from here. There is no
  <code>packages/</code> directory, no <code>kumo-figma</code> package, no
  <code>figma:sync</code> script and no <code>component-registry.json</code>. The page is kept
  as reference for contributors who also work in the upstream repository.
  <p class="mt-3">
    <strong>What this package does give you:</strong> design tokens that a Figma file can
    consume. <code>src/tokens.css</code> holds all 64 tokens, and
    <code>npm run catalog:tokens</code> regenerates
    <code>src/lib/docs/color-tokens.js</code> from it. If you want the tokens in Figma, read
    them from there rather than running the plugin.
  </p>
</div>

<h2>Kumo Figma Plugin</h2>
<p>
  The Kumo Figma plugin generates production-quality Figma components directly
  from Kumo component definitions. This keeps design and code in sync — components
  in Figma are generated from the same source of truth as the React components you
  use in code.
</p>
<p>
  The plugin reads from <code>component-registry.json</code> and creates Figma
  ComponentSets with proper auto-layout, semantic color variable bindings, and all
  variant combinations.
</p>

<h2>Local Development Setup</h2>
<p>
  Follow these steps to build and test the Figma plugin locally on any Figma file.
</p>

<h3>1. Build the Plugin</h3>
<p>From the repository root, run:</p>
<Snippet code={buildCode} lang="bash" />
<p>
  This generates theme data, loader data, and icons, then bundles the plugin code
  into <code>src/code.js</code>.
</p>

<h3>2. Import the Plugin in Figma</h3>
<p>
  Open Figma Desktop (plugin development requires the desktop app, not the web
  version).
</p>
<ol>
  <li>Go to <strong>Plugins</strong> in the menu bar</li>
  <li>Select <strong>Development</strong> → <strong>Import plugin from manifest...</strong></li>
  <li>
    Navigate to <code>packages/kumo-figma/src/manifest.json</code> in your local
    kumo repository
  </li>
</ol>

<h3>3. Run the Plugin</h3>
<p>Once imported, the plugin appears in your development plugins list.</p>
<ol>
  <li>Open any Figma file (or the Kumo design file if you have access)</li>
  <li>Go to <strong>Plugins</strong> → <strong>Development</strong> → <strong>Kumo UI Kit Generator</strong></li>
</ol>

<h3>4. Use the Plugin UI</h3>
<p>
  The plugin opens a panel where you can select which components to generate.
  Click the component buttons to generate their Figma equivalents.
</p>

<div class="my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle">
  <strong>Note:</strong> For components to bind to semantic color variables
  correctly, the target Figma file must have the <code>kumo-colors</code> variable
  collection. Run the token sync script first if you're setting up a new file.
</div>

<h2>Environment Variables</h2>
<p>
  The token sync script requires environment variables to authenticate with the
  Figma API and target the correct file.
</p>

<h3>Setup</h3>
<ol>
  <li>
    Get a
    <a href="https://www.figma.com/developers/api#authentication">
      Figma personal access token
    </a>
    from Figma Settings → Personal Access Tokens
  </li>
  <li>Copy the environment template:</li>
</ol>
<Snippet code={envCopyCode} lang="bash" />
<ol start="3">
  <li>Configure the environment variables in <code>.env</code></li>
</ol>

<h3>Required Variables</h3>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-kumo-hairline text-left text-kumo-strong">
      <th class="px-3 py-2 font-semibold">Variable</th>
      <th class="px-3 py-2 font-semibold">Required</th>
      <th class="px-3 py-2 font-semibold">Description</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-kumo-hairline">
      <td class="px-3 py-2 font-mono text-[13px] whitespace-nowrap">FIGMA_TOKEN</td>
      <td class="px-3 py-2">Yes</td>
      <td class="px-3 py-2">Your Figma personal access token for API authentication</td>
    </tr>
    <tr class="border-b border-kumo-hairline">
      <td class="px-3 py-2 font-mono text-[13px] whitespace-nowrap">FIGMA_FILE_KEY</td>
      <td class="px-3 py-2">Yes</td>
      <td class="px-3 py-2">The file key from your Figma URL: <code>figma.com/file/&#123;FILE_KEY&#125;/...</code></td>
    </tr>
    <tr class="last:border-0">
      <td class="px-3 py-2 font-mono text-[13px] whitespace-nowrap">FIGMA_COLLECTION_NAME</td>
      <td class="px-3 py-2">No</td>
      <td class="px-3 py-2">Variable collection name in Figma. Defaults to <code>kumo-colors</code></td>
    </tr>
  </tbody>
</table>

<Snippet code={envCode} lang="bash" />

<div class="my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle">
  <strong>Security:</strong> Never commit your Figma token. The <code>.env</code>
  file is gitignored.
</div>

<h2>Token Sync</h2>
<p>
  Before generating components, sync Kumo's semantic color tokens to Figma. This
  creates the <code>kumo-colors</code> variable collection that components bind to
  for consistent theming.
</p>

<h3>Run Token Sync</h3>
<Snippet code={syncCode} lang="bash" />
<p>
  This parses tokens from <code>theme-kumo.css</code>, resolves
  <code>light-dark()</code> values for both modes, and pushes them to Figma via the
  Variables API.
</p>

<h2>What Gets Generated</h2>
<p>
  The Kumo Figma workflow produces two types of output in your target Figma file:
</p>

<h3>1. Figma Variables (Token Sync)</h3>
<p>
  The token sync script creates a <code>kumo-colors</code> variable collection
  containing:
</p>
<ul>
  <li>
    <strong>Color variables</strong> — All semantic tokens like
    <code>color-primary</code>, <code>color-surface</code>,
    <code>text-color-muted</code>
  </li>
  <li>
    <strong>Light and dark modes</strong> — Each variable has values for both color
    schemes
  </li>
  <li>
    <strong>Theme overrides</strong> — Extended modes like FedRAMP with their
    specific color overrides
  </li>
</ul>
<p>
  Variables appear in Figma's Variables panel and can be used throughout your
  design file. When you switch modes, all bound colors update automatically.
</p>

<h3>2. Figma Components (Plugin)</h3>
<p>
  The plugin generates a <strong>"ui kit"</strong> page containing ComponentSets
  for each Kumo component:
</p>
<ul>
  <li>
    <strong>ComponentSets with variants</strong> — Each component (Button, Badge,
    Input, etc.) becomes a ComponentSet with all its variant combinations
  </li>
  <li>
    <strong>Variable bindings</strong> — Fills, strokes, and text colors are bound
    to <code>kumo-colors</code> variables, not hardcoded values
  </li>
  <li>
    <strong>Auto-layout</strong> — Components use Figma auto-layout matching the
    CSS flexbox behavior
  </li>
  <li>
    <strong>Proper sizing</strong> — Spacing, padding, border-radius, and font
    sizes match the code implementation
  </li>
</ul>

<h4>Currently Generated Components (30+)</h4>
<p>
  Badge, Banner, Breadcrumbs, Button, Checkbox, ClipboardText, Code, CodeBlock,
  Collapsible, Combobox, CommandPalette, Dialog, Dropdown, Empty, Input, InputArea,
  Label, LayerCard, LinkButton, Loader, MenuBar, Meter, Pagination, Radio,
  RefreshButton, Select, SensitiveInput, Surface, Switch, Table, Tabs, Text, Toast,
  Tooltip
</p>

<h3>Destructive Sync</h3>
<p>
  The plugin uses <strong>destructive sync</strong> — it purges all existing
  generated content and recreates everything fresh on each run. This ensures the
  Figma file always matches the current state of the codebase. Don't manually edit
  generated components; your changes will be overwritten on the next sync.
</p>

<h2>Complete Workflow</h2>
<p>The typical workflow when updating components:</p>
<Snippet code={workflowCode} lang="bash" />

<h2>Plugin Architecture</h2>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-kumo-hairline text-left text-kumo-strong">
      <th class="px-3 py-2 font-semibold">Directory</th>
      <th class="px-3 py-2 font-semibold">Purpose</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-kumo-hairline"><td class="px-3 py-2 font-mono text-[13px] whitespace-nowrap">src/code.ts</td><td class="px-3 py-2">Main plugin entry point, orchestrates generators</td></tr>
    <tr class="border-b border-kumo-hairline"><td class="px-3 py-2 font-mono text-[13px] whitespace-nowrap">src/ui.html</td><td class="px-3 py-2">Plugin UI (component selection panel)</td></tr>
    <tr class="border-b border-kumo-hairline"><td class="px-3 py-2 font-mono text-[13px] whitespace-nowrap">src/generators/</td><td class="px-3 py-2">30+ component generators (badge.ts, button.ts, etc.)</td></tr>
    <tr class="border-b border-kumo-hairline"><td class="px-3 py-2 font-mono text-[13px] whitespace-nowrap">src/parsers/</td><td class="px-3 py-2">Tailwind-to-Figma converters, registry parsing</td></tr>
    <tr class="last:border-0"><td class="px-3 py-2 font-mono text-[13px] whitespace-nowrap">scripts/</td><td class="px-3 py-2">Token sync script for Figma Variables API</td></tr>
  </tbody>
</table>

<h2>Adding a New Component Generator</h2>
<p>
  When you add a new component to Kumo, create a corresponding Figma generator:
</p>
<ol>
  <li>Create <code>src/generators/yourcomponent.ts</code></li>
  <li>Import shared utilities from <code>shared.ts</code></li>
  <li>Register in the <code>GENERATORS</code> array in <code>code.ts</code></li>
  <li>
    Run <code>pnpm --filter @cloudflare/kumo-figma validate</code> to verify drift
    detection passes
  </li>
</ol>
<p>
  If a component doesn't need Figma representation (utility or layout-only), add it
  to <code>EXCLUDED_COMPONENTS</code> in <code>drift-detection.test.ts</code>.
</p>

<h2>Troubleshooting</h2>

<h3>"kumo-colors collection not found"</h3>
<p>
  The target Figma file needs the variable collection. Run the token sync script
  first:
</p>
<Snippet code={troubleSyncCode} lang="bash" />

<h3>"Variable not found: color-primary"</h3>
<p>
  Variable names must match the kumo-colors collection. Verify tokens synced
  correctly by checking the Variables panel in Figma.
</p>

<h3>"Font not found"</h3>
<p>
  The plugin uses Inter font, which is a default Figma font. Ensure you have it
  available in your Figma fonts.
</p>

<h3>Plugin not appearing in menu</h3>
<p>
  Make sure you're using Figma Desktop (not web) and that you imported the manifest
  from the correct path: <code>packages/kumo-figma/src/manifest.json</code>
</p>

<h2>Related</h2>
<ul>
  <li><a href="#colors">Colors</a> — Semantic color token reference</li>
  <li><a href="#registry">Registry</a> — Component registry that the plugin reads from</li>
  <li><a href="#contributing">Contributing</a> — Adding new components and generators</li>
</ul>
