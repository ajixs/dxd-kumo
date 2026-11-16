<script>
  import Snippet from './Snippet.svelte';

  const installCode = `npx @cloudflare/kumo help`;
  const blocksCode = `# Initialize kumo.json configuration
npx @cloudflare/kumo init

# List all available blocks
npx @cloudflare/kumo blocks

# Install a block to your project
npx @cloudflare/kumo add PageHeader`;
  const registryCode = `# List all Kumo components with categories
npx @cloudflare/kumo ls

# Get detailed documentation for a component
npx @cloudflare/kumo doc Button

# Get documentation for all components
npx @cloudflare/kumo docs`;
</script>

<h1>CLI</h1>
<p>Access component documentation and install blocks from your terminal.</p>

<h2>Installation</h2>
<p>The Kumo CLI is available via npx. No installation required.</p>
<Snippet code={installCode} lang="bash" />

<h2>Commands</h2>

<h3>Blocks</h3>
<p>Install copy-paste blocks into your project for full customization.</p>
<Snippet code={blocksCode} lang="bash" />

<h3>Component Registry</h3>
<p>Access component documentation directly from your terminal.</p>
<Snippet code={registryCode} lang="bash" />

<h2>Try it out</h2>
<p>Type commands in the interactive terminal below to explore the CLI.</p>
