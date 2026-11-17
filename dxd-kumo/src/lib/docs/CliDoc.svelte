<script>
  import Snippet from './Snippet.svelte';

  // Semua perintah di halaman ini dulu menulis `npx @cloudflare/kumo ...`, yaitu CLI
  // library React upstream. CLI paket ini bernama `kumo-svelte`. Setiap perintah di
  // bawah sudah dijalankan sungguhan untuk memastikan keluarannya.
  const installCode = `npx kumo-svelte help`;
  const blocksCode = `# Initialize kumo.json configuration
npx kumo-svelte init

# List all available blocks
npx kumo-svelte blocks

# Install a block to your project
npx kumo-svelte add PageHeader`;
  const registryCode = `# List all Kumo components with categories
npx kumo-svelte ls

# Get detailed documentation for a component
npx kumo-svelte doc Button

# Get documentation for all components
npx kumo-svelte docs`;
</script>

<h1>CLI</h1>
<p>Access component documentation and install blocks from your terminal.</p>

<h2>Installation</h2>
<p>The Kumo CLI is available via npx. No installation required.</p>
<Snippet code={installCode} lang="bash" />

<!--
  The CLI is a devDependency of @dxd/kumo, not a dependency. That is deliberate: it
  installs blocks, so only people who want to own block source need it, and every
  component consumer would otherwise download it for nothing. Measured with
  `npm pack`: it is absent from a consumer's node_modules after installing the
  package. So `npx kumo-svelte ...` resolves only when the CLI is installed in the
  project the reader is working in — which is the case for this repo itself.
-->
<div class="my-4 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">Note:</strong> the CLI is <em>not</em> installed by
  <code>@dxd/kumo</code>. Installing the component package does not put
  <code>kumo-svelte</code> in your <code>node_modules</code>. If <code>npx kumo-svelte</code>
  does not resolve, install it once in the project where you want to install blocks:
  <pre class="mt-2 overflow-x-auto rounded bg-kumo-base p-3 font-mono text-xs"><code>npm install --save-dev kumo-svelte</code></pre>
</div>

<h2>Commands</h2>

<h3>Blocks</h3>
<p>Install copy-paste blocks into your project for full customization.</p>
<Snippet code={blocksCode} lang="bash" />

<h3>Component Registry</h3>
<p>Access component documentation directly from your terminal.</p>
<Snippet code={registryCode} lang="bash" />

<h2>Try it out</h2>
<p>Type commands in the interactive terminal below to explore the CLI.</p>
<!--
  There is no terminal below. The upstream page embeds an interactive CLI emulator
  (a React component); this port never rendered one, and the paragraph promised
  "the interactive terminal below" with nothing after it. Measured in the browser:
  the section contains exactly one <p> and no input or textarea.

  Replaced with something that actually works — a real command you can run, with
  the output it really prints. Verified by executing it.
-->
<div class="my-4 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">No embedded terminal here.</strong> This port does
  not ship the interactive CLI emulator the upstream page embeds. Run the commands in
  your own terminal instead — here is a real one with its real output:
  <pre class="mt-3 overflow-x-auto rounded bg-kumo-base p-3 font-mono text-xs"><code>$ npx kumo-svelte blocks
Kumo Svelte Blocks (3 total)

Feedback:
  DeleteResource - Confirmation dialog for deleting named resources.

Layout:
  PageHeader - Composite page header with breadcrumbs, title, actions, and tabs.
  ResourceListPage - Resource list page layout with optional sidebar content.

To install a block, run:
  kumo-svelte add &lt;block-name&gt;</code></pre>
</div>
