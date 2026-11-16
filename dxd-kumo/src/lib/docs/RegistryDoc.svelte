<script>
  import { COMPONENT_REGISTRY } from './component-registry.js';
  import Snippet from './Snippet.svelte';

  const cliCode = `# List all components
npx @cloudflare/kumo ls

# Get docs for a specific component
npx @cloudflare/kumo doc Button`;
  const httpCode = `# JSON endpoint
curl https://kumo-ui.com/api/component-registry`;
  const jqCode = `# Get Button props
jq '.components.Button.props' packages/kumo/ai/component-registry.json

# List components by category
jq '.search.byCategory' packages/kumo/ai/component-registry.json`;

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

<div class="my-6 rounded-lg ring ring-kumo-hairline">
  <div class="flex flex-wrap items-center gap-3 border-b border-kumo-hairline px-4 py-3">
    <input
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
