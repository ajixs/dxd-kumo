<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import { Tabs } from '../custom/tabs-compound.js';
  import Button from '../custom/Button.svelte';

  let activeTab = $state('tab1');
  let showExtraTabs = $state(true);

  const tabs3 = [
    { value: 'tab1', label: 'Tab 1' },
    { value: 'tab2', label: 'Tab 2' },
    { value: 'tab3', label: 'Tab 3' },
  ];

  const tabs8 = [
    { value: 'overview', label: 'Overview' },
    { value: 'analytics', label: 'Analytics' },
    { value: 'reports', label: 'Reports' },
    { value: 'notifications', label: 'Notifications' },
    { value: 'settings', label: 'Settings' },
    { value: 'billing', label: 'Billing' },
    { value: 'security', label: 'Security' },
    { value: 'integrations', label: 'Integrations' },
  ];

  const productionLikeTabs = [
    { value: 'overview', label: 'Overview' },
    { value: 'metrics', label: 'Metrics' },
    { value: 'deployments', label: 'Deployments' },
    { value: 'observability', label: 'Observability' },
    { value: 'domains', label: 'Domains' },
    { value: 'access', label: 'Access' },
    { value: 'settings', label: 'Settings' },
  ];

  const productionLikeExtraTabs = [
    { value: 'analytics', label: 'Analytics' },
    { value: 'logs', label: 'Logs' },
    { value: 'security', label: 'Security' },
  ];

  const dynamicTabs = $derived(showExtraTabs ? [...productionLikeTabs, ...productionLikeExtraTabs] : productionLikeTabs);

  const installationCode = `import { Tabs } from "@dxd/kumo";`;

  const granularCode = `import { Tabs } from "@dxd/kumo/components/tabs";`;

  const usageCode = `<script>
  import { Tabs } from "@dxd/kumo";
<\/script>

<Tabs
  tabs={[
    { value: "overview", label: "Overview" },
    { value: "settings", label: "Settings" },
  ]}
  selectedValue="overview"
/>`;

  const segmentedCode = `<script>
  import { Tabs } from "@dxd/kumo";
<\/script>

<Tabs
  variant="segmented"
  tabs={[
    { value: "tab1", label: "Tab 1" },
    { value: "tab2", label: "Tab 2" },
    { value: "tab3", label: "Tab 3" },
  ]}
  selectedValue="tab1"
/>`;

  const underlineCode = `<script>
  import { Tabs } from "@dxd/kumo";
<\/script>

<Tabs
  variant="underline"
  tabs={[
    { value: "tab1", label: "Tab 1" },
    { value: "tab2", label: "Tab 2" },
    { value: "tab3", label: "Tab 3" },
  ]}
  selectedValue="tab1"
/>`;

  const smCode = `<script>
  import { Tabs } from "@dxd/kumo";
<\/script>

<Tabs
  variant="segmented"
  size="sm"
  tabs={[{ value: "tab1", label: "Tab 1" }, { value: "tab2", label: "Tab 2" }]}
  selectedValue="tab1"
/>

<Tabs
  variant="underline"
  size="sm"
  tabs={[{ value: "tab1", label: "Tab 1" }, { value: "tab2", label: "Tab 2" }]}
  selectedValue="tab1"
/>`;

  const controlledCode = `<script>
  import { Tabs } from "@dxd/kumo";

  let activeTab = $state("tab1");
<\/script>

<Tabs
  tabs={[{ value: "tab1", label: "Tab 1" }, { value: "tab2", label: "Tab 2" }]}
  bind:value={activeTab}
/>

<p>Active tab: <code>{activeTab}</code></p>`;

  const manyCode = `<script>
  import { Tabs } from "@dxd/kumo";
<\/script>

<div class="w-full max-w-md">
  <Tabs
    tabs={[
      { value: "overview", label: "Overview" },
      { value: "analytics", label: "Analytics" },
      { value: "reports", label: "Reports" },
      { value: "notifications", label: "Notifications" },
      { value: "settings", label: "Settings" },
      { value: "billing", label: "Billing" },
      { value: "security", label: "Security" },
      { value: "integrations", label: "Integrations" },
    ]}
    selectedValue="overview"
  />
</div>`;

  const overflowCode = `<script>
  import { Tabs } from "@dxd/kumo";
<\/script>

<div class="w-full max-w-xs">
  <Tabs
    tabs={[
      { value: "overview", label: "Overview" },
      { value: "analytics", label: "Analytics" },
      { value: "reports", label: "Reports" },
      { value: "notifications", label: "Notifications" },
      { value: "settings", label: "Settings" },
      { value: "billing", label: "Billing" },
      { value: "security", label: "Security" },
      { value: "integrations", label: "Integrations" },
    ]}
    selectedValue="overview"
  />
</div>`;

  const dynamicCode = `<script>
  import { Tabs } from "@dxd/kumo";

  let showExtraTabs = $state(true);
  const productionLikeTabs = [
    { value: "overview", label: "Overview" },
    { value: "metrics", label: "Metrics" },
    { value: "deployments", label: "Deployments" },
    { value: "observability", label: "Observability" },
    { value: "domains", label: "Domains" },
    { value: "access", label: "Access" },
    { value: "settings", label: "Settings" },
  ];
  const extra = [
    { value: "analytics", label: "Analytics" },
    { value: "logs", label: "Logs" },
    { value: "security", label: "Security" },
  ];
<\/script>

<Tabs
  tabs={showExtraTabs ? [...productionLikeTabs, ...extra] : productionLikeTabs}
  selectedValue="settings"
/>

<button onclick={() => (showExtraTabs = !showExtraTabs)}>
  Toggle extra tabs
</button>`;
</script>

<h1>Tabs</h1>
<p>
  A set of layered sections of content, known as tab panels, displayed one at a
  time.
</p>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={installationCode} lang="svelte" />

<h3>Granular</h3>
<Snippet code={granularCode} lang="svelte" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />
<ComponentExample code={usageCode} controlled={false}>
  <div class="flex flex-col items-start gap-6">
    <div>
      <p class="mb-2 text-sm text-kumo-subtle">Segmented (default)</p>
      <Tabs tabs={tabs3} selectedValue="tab1" />
    </div>
    <div>
      <p class="mb-2 text-sm text-kumo-subtle">Underline</p>
      <Tabs variant="underline" tabs={tabs3} selectedValue="tab1" />
    </div>
  </div>
</ComponentExample>

<h2>Examples</h2>

<h3>Variants</h3>

<h4>Segmented (Default)</h4>
<p>A pill-shaped indicator slides between tabs on a subtle background.</p>
<ComponentExample code={segmentedCode} controlled={false}>
  <Tabs tabs={tabs3} selectedValue="tab1" />
</ComponentExample>

<h4>Underline</h4>
<p>
  A bottom border with a primary-colored indicator. The active tab has bolder
  text for emphasis.
</p>
<ComponentExample code={underlineCode} controlled={false}>
  <Tabs variant="underline" tabs={tabs3} selectedValue="tab1" />
</ComponentExample>

<h3>Small Size</h3>
<p>
  Use <code>size="sm"</code> for a compact tab bar that matches
  <code>Input size="sm"</code> height (h-6.5 / 26px). Useful inside toolbars and
  filter rows.
</p>
<ComponentExample code={smCode} controlled={false}>
  <div class="flex flex-col items-start gap-6">
    <div>
      <p class="mb-2 text-sm text-kumo-subtle">Segmented sm</p>
      <Tabs variant="segmented" size="sm" tabs={tabs3} selectedValue="tab1" />
    </div>
    <div>
      <p class="mb-2 text-sm text-kumo-subtle">Underline sm</p>
      <Tabs variant="underline" size="sm" tabs={tabs3} selectedValue="tab1" />
    </div>
  </div>
</ComponentExample>

<h3>Controlled</h3>
<p>Use the <code>value</code> and <code>onValueChange</code> props for controlled state.</p>
<ComponentExample code={controlledCode} controlled={false}>
  <div class="space-y-4">
    <Tabs tabs={tabs3} bind:value={activeTab} />
    <p class="text-sm text-kumo-subtle">
      Active tab: <code class="text-sm">{activeTab}</code>
    </p>
  </div>
</ComponentExample>

<h3>Many Tabs</h3>
<p>Tabs automatically scroll horizontally when there are many items.</p>
<ComponentExample code={manyCode} controlled={false}>
  <div class="w-full max-w-md">
    <Tabs tabs={tabs8} selectedValue="overview" />
  </div>
</ComponentExample>

<h3>Horizontal Overflow</h3>
<p>
  When segmented tabs overflow their container, scroll buttons appear at the
  clipped edge. Use them, horizontal scrolling, or mouse drag to reveal
  off-screen tabs.
</p>
<ComponentExample code={overflowCode} controlled={false}>
  <div class="w-full max-w-xs">
    <Tabs tabs={tabs8} selectedValue="overview" />
  </div>
</ComponentExample>

<h3>Dynamic Tab Count</h3>
<p>
  This example toggles between an overflowing tab set and the production-like
  seven-tab set. When the extra tabs disappear, the end overflow control should
  hide once the remaining tabs fit.
</p>
<ComponentExample code={dynamicCode} controlled={false}>
  <div class="space-y-3">
    <div class="w-full max-w-[588px]">
      <Tabs tabs={dynamicTabs} selectedValue="settings" />
    </div>
    <div class="flex items-center gap-3 text-sm text-kumo-subtle">
      <Button
        variant="outline"
        size="sm"
        onclick={() => (showExtraTabs = !showExtraTabs)}
      >
        Toggle extra tabs
      </Button>
      <span>{showExtraTabs ? '10 tabs' : '7 tabs'}</span>
    </div>
  </div>
</ComponentExample>

<h2>API Reference</h2>

<PropsTable component="Tabs" />

<h3>TabsItem</h3>
<div class="not-prose overflow-x-auto">
  <table class="w-full text-sm">
    <thead>
      <tr class="border-b border-kumo-hairline text-kumo-strong">
        <th class="px-4 py-3 text-left font-semibold">Property</th>
        <th class="px-4 py-3 text-left font-semibold">Type</th>
        <th class="px-4 py-3 text-left font-semibold">Required</th>
      </tr>
    </thead>
    <tbody class="text-kumo-strong">
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">value</td>
        <td class="px-4 py-3 font-mono text-xs">string</td>
        <td class="px-4 py-3 font-mono text-xs">Yes</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">label</td>
        <td class="px-4 py-3 font-mono text-xs">Snippet</td>
        <td class="px-4 py-3 font-mono text-xs">Yes</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">className</td>
        <td class="px-4 py-3 font-mono text-xs">string</td>
        <td class="px-4 py-3 font-mono text-xs">No</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">render</td>
        <td class="px-4 py-3 font-mono text-xs">Snippet</td>
        <td class="px-4 py-3 font-mono text-xs">No</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">nativeButton</td>
        <td class="px-4 py-3 font-mono text-xs">boolean</td>
        <td class="px-4 py-3 font-mono text-xs">No</td>
      </tr>
    </tbody>
  </table>
</div>
