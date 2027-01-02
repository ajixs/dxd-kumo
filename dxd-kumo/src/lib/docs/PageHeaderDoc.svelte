<script>
  // Docs page for the PageHeader block — slug `blocks/page-header`.
  // Modeled 1:1 on the upstream mdx
  // (kumo-docs-astro/src/pages/blocks/page-header.mdx) and the upstream
  // demos (kumo-docs-astro/src/components/demos/PageHeaderDemo.tsx),
  // with phosphor icon props mapped to the ported <Icon> component.
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import PageHeaderHero from './demos/page-header/Hero.svelte';
  import PageHeaderBasic from './demos/page-header/Basic.svelte';
  import PageHeaderWithIcons from './demos/page-header/WithIcons.svelte';
  import PageHeaderWithTabs from './demos/page-header/WithTabs.svelte';
  import PageHeaderWithActions from './demos/page-header/WithActions.svelte';
  import PageHeaderWithTitle from './demos/page-header/WithTitle.svelte';
  import PageHeaderWithTitleDescription from './demos/page-header/WithTitleDescription.svelte';
  import PageHeaderComplete from './demos/page-header/Complete.svelte';
  import heroCode from './demos/page-header/Hero.svelte?raw';
  import basicCode from './demos/page-header/Basic.svelte?raw';
  import iconsCode from './demos/page-header/WithIcons.svelte?raw';
  import tabsCode from './demos/page-header/WithTabs.svelte?raw';
  import actionsCode from './demos/page-header/WithActions.svelte?raw';
  import titleCode from './demos/page-header/WithTitle.svelte?raw';
  import titleDescriptionCode from './demos/page-header/WithTitleDescription.svelte?raw';
  import completeCode from './demos/page-header/Complete.svelte?raw';

  // ── Shared tab sets ─────────────────────────────────────────────
  const heroTabs = [
    { label: 'Overview', value: 'overview' },
    { label: 'Metrics', value: 'metrics' },
    { label: 'Deployments', value: 'deployments' },
    { label: 'Bindings', value: 'bindings' },
    { label: 'Observability', value: 'observability' },
    { label: 'Settings', value: 'settings' },
  ];

  const basicTabs = [
    { label: 'General', value: 'general' },
    { label: 'Security', value: 'security' },
    { label: 'Notifications', value: 'notifications' },
  ];

  const actionsTabs = [
    { label: 'Overview', value: 'overview' },
    { label: 'Settings', value: 'settings' },
  ];

  const completeTabs = [
    { label: 'Overview', value: 'overview' },
    { label: 'Analytics', value: 'analytics' },
    { label: 'Settings', value: 'settings' },
  ];

  // ── Code samples (shown next to each demo) ──────────────────────

  const usageCode = `<script>
  import { Breadcrumbs, Button, Icon, PageHeader } from '@dxd/kumo';
<\/script>

{#snippet breadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Link href="#">Projects</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>My Project</Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}

<PageHeader
  {breadcrumbs}
  tabs={[
    { label: 'Overview', value: 'overview' },
    { label: 'Settings', value: 'settings' },
  ]}
  defaultTab="overview"
  onValueChange={(value) => console.log(value)}
/>`;







</script>

<h1>Page Header</h1>
<p>A composite component that combines breadcrumbs and tabs for page navigation.</p>

<ComponentExample code={heroCode}>
  <PageHeaderHero />
</ComponentExample>

<h2>Installation</h2>
<p>
  <code>PageHeader</code> is a <strong>block</strong>: a page-navigation composition
  that ships inside <code>@dxd/kumo</code>. There is no CLI copy step, so
  installing the package is all it takes. The block source lives in
  <code>src/lib/custom/PageHeader.svelte</code> if you need to fork it.
</p>
<div class="space-y-4">
  <div>
    <p><strong>1. Install the package</strong></p>
    <Snippet code={`npm install @dxd/kumo`} lang="bash" />
  </div>
  <div>
    <p><strong>2. Import from the barrel</strong></p>
    <Snippet code={`import { PageHeader } from '@dxd/kumo';`} lang="js" />
  </div>
  <div>
    <p><strong>3. Or use the granular entry point</strong></p>
    <Snippet
      code={`import { PageHeader } from '@dxd/kumo/components/page-header';`}
      lang="js"
    />
  </div>
</div>

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Basic</h3>
<ComponentExample code={basicCode}>
  <PageHeaderBasic />
</ComponentExample>

<h3>With Icons</h3>
<ComponentExample code={iconsCode}>
  <PageHeaderWithIcons />
</ComponentExample>

<h3>With Tabs</h3>
<ComponentExample code={tabsCode}>
  <PageHeaderWithTabs />
</ComponentExample>

<h3>With Actions</h3>
<ComponentExample code={actionsCode}>
  <PageHeaderWithActions />
</ComponentExample>

<h3>With Title</h3>
<ComponentExample code={titleCode}>
  <PageHeaderWithTitle />
</ComponentExample>

<h3>With Title and Description</h3>
<ComponentExample code={titleDescriptionCode}>
  <PageHeaderWithTitleDescription />
</ComponentExample>

<h3>Complete Example</h3>
<p>Combining breadcrumbs, title, description, tabs, and actions.</p>
<ComponentExample code={completeCode}>
  <PageHeaderComplete />
</ComponentExample>

<h2 id="page-header-api">API Reference</h2>
<PropsTable component="PageHeader" />

<h3>TabsItem</h3>
<div class="not-prose overflow-x-auto">
  <table class="w-full text-sm">
    <thead>
      <tr class="border-b border-kumo-hairline text-kumo-strong">
        <th class="px-4 py-3 text-left font-semibold">Property</th>
        <th class="px-4 py-3 text-left font-semibold">Type</th>
      </tr>
    </thead>
    <tbody class="text-kumo-strong">
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">label</td>
        <td class="px-4 py-3 font-mono text-xs">string</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">value</td>
        <td class="px-4 py-3 font-mono text-xs">string</td>
      </tr>
    </tbody>
  </table>
</div>
