<script>
  import ResourceList from '../custom/ResourceList.svelte';
  import Surface from '../custom/Surface.svelte';
  import Code from '../custom/Code.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import Snippet from './Snippet.svelte';

  const initCode = 'npx @cloudflare/kumo init';
  const installCode = 'npx @cloudflare/kumo add ResourceListPage';
  const importCode = `// The path depends on your kumo.json blocksDir setting
// Default: src/components/kumo/
import { ResourceListPage } from "./components/kumo/resource-list/resource-list";`;
  const usageCode = `<ResourceListPage
  title="Databases"
  description="Manage your database instances and configurations"
  icon={databaseIcon}
>
  <Surface class="p-6">{/* Your resource list content */}</Surface>
</ResourceListPage>`;

  // --- Complete demo (hero) ---
  const completeCode = `<ResourceListPage
  title="KV Namespaces"
  description="Store key-value data globally with low-latency access"
  icon={databaseIcon}
  usage={usageSnippet}
  additionalContent={learnMoreSnippet}
>
  <div class="space-y-4">
    <Surface class="p-6">
      <h4 class="mb-2 truncate font-semibold">production-kv</h4>
      <p class="text-sm text-kumo-subtle">Created 2 days ago</p>
    </Surface>
    <Surface class="p-6">
      <h4 class="mb-2 truncate font-semibold">staging-kv</h4>
      <p class="text-sm text-kumo-subtle">Created 1 week ago</p>
    </Surface>
  </div>
</ResourceListPage>`;
  const basicCode = `<ResourceListPage
  title="Databases"
  description="Manage your database instances and configurations"
  icon={databaseIcon}
>
  <Surface class="p-6">
    <p>Main content area - your resource list would go here</p>
  </Surface>
</ResourceListPage>`;
  const withUsageCode = `<ResourceListPage
  title="API Keys"
  description="Create and manage API keys for your applications"
  usage={quickStartSnippet}
>
  <Surface class="p-6">
    <p>API keys list would appear here</p>
  </Surface>
</ResourceListPage>`;
</script>

{#snippet databaseIcon()}
  <!-- Phosphor Database regular icon (multi-element, not in ICON_PATHS) -->
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    viewBox="0 0 256 256"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="16"
    aria-hidden="true"
    class="text-kumo-subtle"
  >
    <ellipse cx="128" cy="80" rx="88" ry="48" />
    <path d="M40,80v48c0,26.51,39.4,48,88,48s88-21.49,88-48V80" />
    <path d="M40,128v48c0,26.51,39.4,48,88,48s88-21.49,88-48V128" />
  </svg>
{/snippet}

{#snippet usageSnippet()}
  <Surface class="p-4">
    <h3 class="mb-2 font-semibold">Usage Example</h3>
    <Code
      class="overflow-x-auto"
      lang="ts"
      code={`// Read from KV
const value = await KV.get('key');

// Write to KV
await KV.put('key', 'value');`}
    />
  </Surface>
{/snippet}

{#snippet quickStartSnippet()}
  <Surface class="p-4">
    <h3 class="mb-2 font-semibold">Quick Start</h3>
    <p class="mb-3 text-sm text-kumo-subtle">
      Generate an API key to authenticate your requests
    </p>
    <Code
      class="overflow-x-auto"
      lang="bash"
      code='curl -H "Authorization: Bearer YOUR_API_KEY" https://api.example.com'
    />
  </Surface>
{/snippet}

{#snippet learnMoreSnippet()}
  <Surface class="p-4">
    <h3 class="mb-2 font-semibold">Learn More</h3>
    <p class="text-sm text-kumo-subtle">
      Check out our documentation to learn more about KV storage.
    </p>
  </Surface>
{/snippet}

{#snippet basicContent()}
  <Surface class="p-6">
    <p>Main content area - your resource list would go here</p>
  </Surface>
{/snippet}

{#snippet kvContent()}
  <div class="space-y-4">
    <Surface class="p-6">
      <h4 class="mb-2 truncate font-semibold">production-kv</h4>
      <p class="text-sm text-kumo-subtle">Created 2 days ago</p>
    </Surface>
    <Surface class="p-6">
      <h4 class="mb-2 truncate font-semibold">staging-kv</h4>
      <p class="text-sm text-kumo-subtle">Created 1 week ago</p>
    </Surface>
  </div>
{/snippet}

{#snippet apiKeysContent()}
  <Surface class="p-6">
    <p>API keys list would appear here</p>
  </Surface>
{/snippet}

<h1>Resource List</h1>
<p>A layout component for resource list pages with optional sidebar content.</p>

<ComponentExample code={completeCode}>
  <ResourceList
    title="KV Namespaces"
    description="Store key-value data globally with low-latency access"
    icon={databaseIcon}
    usage={usageSnippet}
    additionalContent={learnMoreSnippet}
  >
    {@render kvContent()}
  </ResourceList>
</ComponentExample>

<h2>Installation</h2>
<p>
  ResourceListPage is a <strong>block</strong> — a CLI-installed component that
  you own and can customize. Unlike regular components, blocks are copied into
  your project so you have full control over the code.
</p>

<p><strong>1. Initialize Kumo config (first time only)</strong></p>
<Snippet code={initCode} lang="bash" />

<p><strong>2. Install the block</strong></p>
<Snippet code={installCode} lang="bash" />

<p><strong>3. Import from your local path</strong></p>
<Snippet code={importCode} lang="js" />

<p class="callout">
  <strong>Why blocks?</strong> Blocks give you full ownership of the code,
  allowing you to customize layouts to fit your specific needs. They're ideal
  for page-level patterns that often need project-specific modifications.
</p>

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Basic</h3>
<p>A minimal resource list page with title, description, and icon.</p>
<ComponentExample code={basicCode}>
  <ResourceList
    title="Databases"
    description="Manage your database instances and configurations"
    icon={databaseIcon}
  >
    {@render basicContent()}
  </ResourceList>
</ComponentExample>

<h3>With Usage Sidebar</h3>
<p>Include a sidebar with usage examples or quick start guides.</p>
<ComponentExample code={withUsageCode}>
  <ResourceList
    title="API Keys"
    description="Create and manage API keys for your applications"
    usage={quickStartSnippet}
  >
    {@render apiKeysContent()}
  </ResourceList>
</ComponentExample>

<h2 id="resource-list-api">API Reference</h2>
<div class="not-prose overflow-x-auto">
  <table class="w-full text-sm">
    <thead>
      <tr class="border-b border-kumo-hairline text-kumo-strong">
        <th class="px-4 py-3 text-left font-semibold">Property</th>
        <th class="px-4 py-3 text-left font-semibold">Type</th>
        <th class="px-4 py-3 text-left font-semibold">Description</th>
      </tr>
    </thead>
    <tbody class="text-kumo-strong">
      <tr class="border-b border-kumo-hairline last:border-0">
        <td class="px-4 py-2.5 font-mono text-[13px] whitespace-nowrap"><code>title</code></td>
        <td class="px-4 py-2.5 font-mono text-[13px] text-kumo-subtle whitespace-nowrap"><code>string</code></td>
        <td class="px-4 py-2.5">Page title displayed at the top</td>
      </tr>
      <tr class="border-b border-kumo-hairline last:border-0">
        <td class="px-4 py-2.5 font-mono text-[13px] whitespace-nowrap"><code>description</code></td>
        <td class="px-4 py-2.5 font-mono text-[13px] text-kumo-subtle whitespace-nowrap"><code>string</code></td>
        <td class="px-4 py-2.5">Page description below the title</td>
      </tr>
      <tr class="border-b border-kumo-hairline last:border-0">
        <td class="px-4 py-2.5 font-mono text-[13px] whitespace-nowrap"><code>icon</code></td>
        <td class="px-4 py-2.5 font-mono text-[13px] text-kumo-subtle whitespace-nowrap"><code>Snippet</code></td>
        <td class="px-4 py-2.5">Icon displayed next to the title</td>
      </tr>
      <tr class="border-b border-kumo-hairline last:border-0">
        <td class="px-4 py-2.5 font-mono text-[13px] whitespace-nowrap"><code>usage</code></td>
        <td class="px-4 py-2.5 font-mono text-[13px] text-kumo-subtle whitespace-nowrap"><code>Snippet</code></td>
        <td class="px-4 py-2.5">Sidebar content for usage examples or quick start guides</td>
      </tr>
      <tr class="border-b border-kumo-hairline last:border-0">
        <td class="px-4 py-2.5 font-mono text-[13px] whitespace-nowrap"><code>additionalContent</code></td>
        <td class="px-4 py-2.5 font-mono text-[13px] text-kumo-subtle whitespace-nowrap"><code>Snippet</code></td>
        <td class="px-4 py-2.5">Additional sidebar content (e.g., resources, links)</td>
      </tr>
      <tr class="border-b border-kumo-hairline last:border-0">
        <td class="px-4 py-2.5 font-mono text-[13px] whitespace-nowrap"><code>children</code></td>
        <td class="px-4 py-2.5 font-mono text-[13px] text-kumo-subtle whitespace-nowrap"><code>Snippet</code></td>
        <td class="px-4 py-2.5">Main content area for the resource list</td>
      </tr>
      <tr class="border-b border-kumo-hairline last:border-0">
        <td class="px-4 py-2.5 font-mono text-[13px] whitespace-nowrap"><code>class</code></td>
        <td class="px-4 py-2.5 font-mono text-[13px] text-kumo-subtle whitespace-nowrap"><code>string</code></td>
        <td class="px-4 py-2.5">Additional CSS classes</td>
      </tr>
    </tbody>
  </table>
</div>

<style>
  /* Same visual treatment as the upstream Callout component. */
  .callout {
    border: 1px solid var(--color-kumo-hairline);
    border-radius: 0.5rem;
    background: var(--color-kumo-base);
    padding: 0.75rem 1rem;
  }
</style>
