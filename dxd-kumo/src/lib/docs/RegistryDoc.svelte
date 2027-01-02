<script>
  import { COMPONENT_REGISTRY } from './component-registry.js';
  import Snippet from './Snippet.svelte';

  // CLI yang benar untuk paket ini. Sebelumnya ketiga snippet menulis perintah
  // upstream yang tidak ada di sini. Yang di bawah sudah dijalankan sungguhan.
  const cliCode = `# List all components
npx kumo-svelte ls

# Get docs for a specific component
npx kumo-svelte doc Button

# Docs for every component at once
npx kumo-svelte docs`;
  const httpCode = `# There is no HTTP endpoint in this package.
# Upstream serves https://kumo-ui.com/api/component-registry; here the registry
# is a local JS module, so read it with node instead:`;
  const jqCode = `# The registry is a JS module, not JSON, so jq cannot read it directly.
# Print it as JSON first, then pipe into jq:
node --input-type=module -e "
  import { COMPONENT_REGISTRY } from './src/lib/docs/component-registry.js';
  console.log(JSON.stringify(COMPONENT_REGISTRY, null, 2));
" > /tmp/kumo-registry.json

# Then the upstream jq queries work, against the local shape:
jq '.Button.props' /tmp/kumo-registry.json

# Every component name
jq 'keys' /tmp/kumo-registry.json`;

  // The upstream page renders the live registry. This port has no HTTP API, so
  // the same data is read straight from component-registry.js.
  const entries = Object.entries(COMPONENT_REGISTRY);
  const totalProps = entries.reduce((n, [, v]) => n + (v.props?.length ?? 0), 0);
  let filter = $state('');
  const shown = $derived(
    entries
      .filter(([name]) => name.toLowerCase().includes(filter.trim().toLowerCase()))
      .slice(0, 40)
  );
</script>

<h1>Component Registry</h1>
<p>
  AI-readable component metadata for LLMs and code generation tools. Auto-generated
  from TypeScript types and component variants.
</p>

<h2>Overview</h2>
<p>
  The component registry is a machine-readable JSON file that describes all Kumo
  components, their props, variants, examples, and semantic tokens. It's designed
  for AI agents, code generators, and other tooling.
</p>
<p>
  This port has no HTTP endpoint; the table below reads the same data straight from
  <code>src/lib/docs/component-registry.js</code>.
</p>

<h2>Accessing the Registry</h2>

<h3>Via CLI</h3>
<Snippet code={cliCode} lang="bash" />

<h3>Via HTTP API</h3>
<Snippet code={httpCode} lang="bash" />

<h3>Via jq (Local)</h3>
<Snippet code={jqCode} lang="bash" />

<h2>Registry Contents</h2>

<!-- Callout (upstream Callout.astro) -->
<div class="my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle">
  The registry includes: component props with types and defaults, variant options
  with descriptions, real code examples from stories, semantic color tokens used,
  and sub-components for compound patterns.
</div>

<!--
  The Callout above is upstream prose, kept verbatim for parity, but in this port it
  overstates what the registry holds. Measured: every entry in
  component-registry.js has exactly two fields — `description` and `props`. There is
  no `examples`, no `tokens`, no `variants`, and no `subComponents`. Compound parts
  do exist, but as separate top-level keys (Select.Option, Select.Group), not as a
  nested field.
-->
<div class="my-6 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">What the registry actually holds here:</strong>
  two fields per entry — <code>description</code> and <code>props</code>. There is no
  <code>examples</code>, <code>tokens</code>, or <code>variants</code> field, so the
  callout above describes upstream's generated registry rather than this one. Compound
  parts appear as separate top-level keys instead, for example
  <code>Select.Option</code> and <code>Select.Group</code>.
  <p class="mt-3">
    For examples and tokens, use the component pages and
    <code>src/tokens.css</code>. For the shape of any entry:
  </p>
  <pre class="mt-2 overflow-x-auto rounded bg-kumo-base p-3 font-mono text-xs"><code>node --input-type=module -e "
  import { COMPONENT_REGISTRY } from './src/lib/docs/component-registry.js';
  console.log(Object.keys(COMPONENT_REGISTRY.Button));
"</code></pre>
</div>

<div class="my-6 rounded-lg ring ring-kumo-hairline">
  <div class="flex flex-wrap items-center gap-3 border-b border-kumo-hairline px-4 py-3">
    <input
      aria-label="Filter components"
      class="w-full max-w-xs rounded-md bg-kumo-control px-3 py-1.5 text-sm text-kumo-default ring ring-kumo-line outline-none focus:ring-2"
      placeholder="Filter components…"
      bind:value={filter}
    />
    <span class="text-sm text-kumo-subtle">
      {entries.length} entries · {totalProps} documented props
    </span>
  </div>
  <div class="max-h-96 overflow-auto">
    <table class="w-full text-sm border-collapse">
      <thead class="sticky top-0 bg-kumo-elevated">
        <tr class="border-b border-kumo-hairline text-left text-kumo-strong">
          <th class="px-3 py-2 font-semibold">Component</th>
          <th class="px-3 py-2 font-semibold">Props</th>
          <th class="px-3 py-2 font-semibold">Description</th>
        </tr>
      </thead>
      <tbody>
        {#each shown as [name, data] (name)}
          <tr class="border-b border-kumo-hairline last:border-0">
            <td class="px-3 py-2 font-mono text-[13px] whitespace-nowrap">{name}</td>
            <td class="px-3 py-2 text-kumo-subtle">{data.props?.length ?? 0}</td>
            <td class="px-3 py-2 text-kumo-subtle">{data.description ?? '—'}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
  {#if shown.length < entries.length}
    <div class="border-t border-kumo-hairline px-4 py-2 text-xs text-kumo-subtle">
      Showing {shown.length} of {entries.length}. Type to filter.
    </div>
  {/if}
</div>
