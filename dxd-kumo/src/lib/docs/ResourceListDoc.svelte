<script>
  import ComponentExample from './ComponentExample.svelte';
  import Snippet from './Snippet.svelte';
  import ResourceListComplete from './demos/resource-list/Complete.svelte';
  import ResourceListBasic from './demos/resource-list/Basic.svelte';
  import ResourceListWithUsage from './demos/resource-list/WithUsage.svelte';
  import completeCode from './demos/resource-list/Complete.svelte?raw';
  import basicCode from './demos/resource-list/Basic.svelte?raw';
  import withUsageCode from './demos/resource-list/WithUsage.svelte?raw';

  const usageCode = `<script>
  import { ResourceList, Surface } from '@dxd/kumo';
<\/script>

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

<ResourceList
  title="Databases"
  description="Manage your database instances and configurations"
  icon={databaseIcon}
>
  <Surface class="p-6"><!-- Your resource list content --></Surface>
</ResourceList>`;

  // --- Complete demo (hero) ---
</script>







<h1>Resource List</h1>
<p>A layout component for resource list pages with optional sidebar content.</p>

<ComponentExample code={completeCode}>
  <ResourceListComplete />
</ComponentExample>

<h2>Installation</h2>
<p>
  <code>ResourceList</code> is a <strong>block</strong>: a page-layout composition
  that ships inside <code>@dxd/kumo</code>. There is no CLI copy step, so
  installing the package is all it takes. The block source lives in
  <code>src/lib/custom/ResourceList.svelte</code> if you need to fork it.
</p>

<div class="space-y-4">
  <div>
    <p><strong>1. Install the package</strong></p>
    <Snippet code={`npm install @dxd/kumo`} lang="bash" />
  </div>
  <div>
    <p><strong>2. Import from the barrel</strong></p>
    <Snippet code={`import { ResourceList } from '@dxd/kumo';`} lang="js" />
  </div>
  <div>
    <p><strong>3. Or use the granular entry point</strong></p>
    <Snippet
      code={`import { ResourceList } from '@dxd/kumo/components/resource-list';`}
      lang="js"
    />
  </div>
</div>

<!-- Callout (upstream Callout.astro: my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle) -->
<div class="my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle">
  <strong>Why blocks?</strong> Blocks give you full ownership of the code,
  allowing you to customize layouts to fit your specific needs. They're ideal
  for page-level patterns that often need project-specific modifications.
</div>

<!--
  Honesty note. Every preview on this page renders a simplified inline replica,
  not the shipped block — the same thing upstream does, for the same reason (its
  demo file says "For this demo, we're using a simplified inline version"). The
  difference is visible: the replica is 400px tall with an xl:grid-cols-[1fr_2fr]
  split, while the shipped block is min-h-screen with a fixed 380px sidebar. A
  reader comparing the preview to a pasted snippet would otherwise think they did
  something wrong. Measured in the browser: the previews compute min-height
  400px, the shipped block is min-h-screen.
-->
<div class="my-6 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">Note for this port:</strong> the previews below are a
  simplified inline replica of the block, not the shipped <code>ResourceList</code>.
  The shipped block is <code>min-h-screen</code> with a fixed <code>380px</code> sidebar,
  while the replica is <code>400px</code> tall with an <code>xl:grid-cols-[1fr_2fr]</code>
  split. Pasting a snippet gives you the shipped block, so it will look taller and its
  sidebar will be narrower than the preview.
</div>

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Basic</h3>
<p>A minimal resource list page with title, description, and icon.</p>
<ComponentExample code={basicCode}>
  <ResourceListBasic />
</ComponentExample>

<h3>With Usage Sidebar</h3>
<p>Include a sidebar with usage examples or quick start guides.</p>
<ComponentExample code={withUsageCode}>
  <ResourceListWithUsage />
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
