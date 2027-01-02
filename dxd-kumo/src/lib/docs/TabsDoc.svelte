<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import TabsUsage from './demos/tabs/Usage.svelte';
  import TabsSegmented from './demos/tabs/Segmented.svelte';
  import TabsUnderline from './demos/tabs/Underline.svelte';
  import TabsSmallSize from './demos/tabs/SmallSize.svelte';
  import TabsControlled from './demos/tabs/Controlled.svelte';
  import TabsManyTabs from './demos/tabs/ManyTabs.svelte';
  import TabsOverflow from './demos/tabs/Overflow.svelte';
  import TabsDynamic from './demos/tabs/Dynamic.svelte';
  import usageCode from './demos/tabs/Usage.svelte?raw';
  import segmentedCode from './demos/tabs/Segmented.svelte?raw';
  import underlineCode from './demos/tabs/Underline.svelte?raw';
  import smCode from './demos/tabs/SmallSize.svelte?raw';
  import controlledCode from './demos/tabs/Controlled.svelte?raw';
  import manyCode from './demos/tabs/ManyTabs.svelte?raw';
  import overflowCode from './demos/tabs/Overflow.svelte?raw';
  import dynamicCode from './demos/tabs/Dynamic.svelte?raw';

  const installationCode = `import { Tabs } from "@dxd/kumo";`;
  const granularCode = `import { Tabs } from "@dxd/kumo/components/tabs";`;
</script>

<h1>Tabs</h1>
<p>
  A set of layered sections of content, known as tab panels, displayed one at a
  time.
</p>

<ComponentExample code={usageCode} controlled={false}>
  <TabsUsage />
</ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={installationCode} lang="svelte" />

<h3>Granular</h3>
<Snippet code={granularCode} lang="svelte" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Variants</h3>

<h4>Segmented (Default)</h4>
<p>A pill-shaped indicator slides between tabs on a subtle background.</p>
<ComponentExample code={segmentedCode} controlled={false}>
  <TabsSegmented />
</ComponentExample>

<h4>Underline</h4>
<p>
  A bottom border with a primary-colored indicator. The active tab has bolder
  text for emphasis.
</p>
<ComponentExample code={underlineCode} controlled={false}>
  <TabsUnderline />
</ComponentExample>

<h3>Small Size</h3>
<p>
  Use <code>size="sm"</code> for a compact tab bar that matches
  <code>Input size="sm"</code> height (h-6.5 / 26px). Useful inside toolbars and
  filter rows.
</p>
<ComponentExample code={smCode} controlled={false}>
  <TabsSmallSize />
</ComponentExample>

<h3>Controlled</h3>
<p>Use the <code>value</code> and <code>onValueChange</code> props for controlled state.</p>
<ComponentExample code={controlledCode} controlled={false}>
  <TabsControlled />
</ComponentExample>

<h3>Many Tabs</h3>
<p>Tabs automatically scroll horizontally when there are many items.</p>
<ComponentExample code={manyCode} controlled={false}>
  <TabsManyTabs />
</ComponentExample>

<h3>Horizontal Overflow</h3>
<p>
  When segmented tabs overflow their container, scroll buttons appear at the
  clipped edge. Use them, horizontal scrolling, or mouse drag to reveal
  off-screen tabs.
</p>
<ComponentExample code={overflowCode} controlled={false}>
  <TabsOverflow />
</ComponentExample>

<h3>Dynamic Tab Count</h3>
<p>
  This example toggles between an overflowing tab set and the production-like
  seven-tab set. When the extra tabs disappear, the end overflow control should
  hide once the remaining tabs fit.
</p>
<ComponentExample code={dynamicCode} controlled={false}>
  <TabsDynamic />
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
