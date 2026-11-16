<script>
  // Docs page for the PageHeader block — slug `blocks/page-header`.
  // Modeled 1:1 on the upstream mdx
  // (kumo-docs-astro/src/pages/blocks/page-header.mdx) and the upstream
  // demos (kumo-docs-astro/src/components/demos/PageHeaderDemo.tsx),
  // with phosphor icon props mapped to the ported <Icon> component.
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import PageHeader from '../custom/PageHeader.svelte';
  import Breadcrumbs from '../custom/breadcrumbs-compound.js';
  import Button from '../custom/Button.svelte';
  import Icon from '../custom/Icon.svelte';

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
  const heroCode = `<script>
  import { Breadcrumbs, Button, Icon, PageHeader } from '@dxd/kumo';
<\/script>

{#snippet houseIcon()}
  <Icon name="house" size={16} />
{/snippet}

{#snippet codeIcon()}
  <Icon name="code" size={16} />
{/snippet}

{#snippet globeIcon()}
  <Icon name="globe" size={16} />
{/snippet}

{#snippet breadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#" icon={houseIcon}>Workers &amp; Pages</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>cloudflare-dev-platform</Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}

<PageHeader
  class="w-full"
  {breadcrumbs}
  tabs={[
    { label: 'Overview', value: 'overview' },
    { label: 'Metrics', value: 'metrics' },
    { label: 'Deployments', value: 'deployments' },
    { label: 'Bindings', value: 'bindings' },
    { label: 'Observability', value: 'observability' },
    { label: 'Settings', value: 'settings' },
  ]}
  defaultTab="overview"
  onValueChange={(value) => console.log(value)}
>
  <Button icon={codeIcon} class="h-8">Edit code</Button>
  <Button icon={globeIcon} variant="primary" class="h-8">Visit</Button>
</PageHeader>`;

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

  const basicCode = `<script>
  import { Breadcrumbs, Button, Icon, PageHeader } from '@dxd/kumo';
<\/script>

{#snippet breadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>Dashboard</Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}

<PageHeader {breadcrumbs} />`;

  const iconsCode = `<script>
  import { Breadcrumbs, Button, Icon, PageHeader } from '@dxd/kumo';
<\/script>

{#snippet houseIcon()}
  <Icon name="house" size={16} />
{/snippet}

{#snippet gearIcon()}
  <Icon name="gear" size={16} />
{/snippet}

{#snippet breadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#" icon={houseIcon}>Home</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current icon={gearIcon}>Settings</Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}

<PageHeader {breadcrumbs} />`;

  const tabsCode = `<script>
  import { Breadcrumbs, Button, Icon, PageHeader } from '@dxd/kumo';
<\/script>

{#snippet breadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>Settings</Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}

<PageHeader
  {breadcrumbs}
  tabs={[
    { label: 'General', value: 'general' },
    { label: 'Security', value: 'security' },
    { label: 'Notifications', value: 'notifications' },
  ]}
  defaultTab="general"
/>`;

  const actionsCode = `<script>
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
>
  <Button variant="primary" size="base">Deploy</Button>
</PageHeader>`;

  const titleCode = `<script>
  import { Breadcrumbs, Button, Icon, PageHeader } from '@dxd/kumo';
<\/script>

{#snippet breadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Link href="#">Products</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>Page title</Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}

<PageHeader {breadcrumbs} title="Page title" />`;

  const titleDescriptionCode = `<script>
  import { Breadcrumbs, Button, Icon, PageHeader } from '@dxd/kumo';
<\/script>

{#snippet breadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Link href="#">Products</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>Page title</Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}

<PageHeader
  {breadcrumbs}
  title="Page title"
  description="Action-led, value-oriented description of what this page does. Optional second sentence with use cases or prerequisites."
/>`;

  const completeCode = `<script>
  import { Breadcrumbs, Button, Icon, PageHeader } from '@dxd/kumo';
<\/script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

{#snippet breadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Link href="#">Products</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>Page title</Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}

<PageHeader
  {breadcrumbs}
  title="Page title"
  description="Action-led, value-oriented description of what this page does."
  tabs={[
    { label: 'Overview', value: 'overview' },
    { label: 'Analytics', value: 'analytics' },
    { label: 'Settings', value: 'settings' },
  ]}
  defaultTab="overview"
>
  <Button variant="outline" size="sm">Export</Button>
  <Button variant="primary" size="sm" icon={plusIcon}>New Item</Button>
</PageHeader>`;
</script>

<!-- ── Breadcrumb snippets (one pair per demo; demos stay independent) ── -->

{#snippet heroBreadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">
      {#snippet icon()}<Icon name="house" size={16} />{/snippet}
      Workers &amp; Pages
    </Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>cloudflare-dev-platform</Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}

{#snippet basicBreadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>Dashboard</Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}

{#snippet iconsBreadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">
      {#snippet icon()}<Icon name="house" size={16} />{/snippet}
      Home
    </Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>
      {#snippet icon()}<Icon name="gear" size={16} />{/snippet}
      Settings
    </Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}

{#snippet tabsBreadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>Settings</Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}

{#snippet actionsBreadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Link href="#">Projects</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>My Project</Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}

{#snippet titleBreadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Link href="#">Products</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>Page title</Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}

<!-- ── Action (children) snippets ───────────────────────────────── -->

{#snippet heroActions()}
  <Button icon={heroCodeIcon} class="h-8">Edit code</Button>
  <Button icon={heroGlobeIcon} variant="primary" className="h-8">Visit</Button>
{/snippet}

{#snippet heroCodeIcon()}
  <Icon name="code" size={16} />
{/snippet}

{#snippet heroGlobeIcon()}
  <Icon name="globe" size={16} />
{/snippet}

{#snippet completeActions()}
  <Button variant="outline" size="sm">Export</Button>
  <Button variant="primary" size="sm" icon={completePlusIcon}>New Item</Button>
{/snippet}

{#snippet completePlusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

<h1>Page Header</h1>
<p>A composite component that combines breadcrumbs and tabs for page navigation.</p>

<ComponentExample code={heroCode}>
  <div class="w-full">
    <PageHeader
      class="w-full"
      breadcrumbs={heroBreadcrumbs}
      tabs={heroTabs}
      defaultTab="overview"
      onValueChange={(value) => console.log(value)}
    >
      {@render heroActions()}
    </PageHeader>
  </div>
</ComponentExample>

<h2>Installation</h2>
<p>
  PageHeader is a <strong>block</strong> — a CLI-installed component that you
  own and can customize. Unlike regular components, blocks are copied into
  your project so you have full control over the code.
</p>

<p><strong>1. Initialize Kumo config (first time only)</strong></p>
<Snippet code={`npx @cloudflare/kumo init`} lang="bash" />

<p><strong>2. Install the block</strong></p>
<Snippet code={`npx @cloudflare/kumo add PageHeader`} lang="bash" />

<p><strong>3. Import from your local path</strong></p>
<Snippet
  code={`// The path depends on your kumo.json blocksDir setting
// Default: src/components/kumo/
import { PageHeader } from "./components/kumo/page-header/page-header";`}
  lang="js"
/>

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Basic</h3>
<ComponentExample code={basicCode}>
  <PageHeader breadcrumbs={basicBreadcrumbs} />
</ComponentExample>

<h3>With Icons</h3>
<ComponentExample code={iconsCode}>
  <PageHeader breadcrumbs={iconsBreadcrumbs} />
</ComponentExample>

<h3>With Tabs</h3>
<ComponentExample code={tabsCode}>
  <div class="w-full">
    <PageHeader
      breadcrumbs={tabsBreadcrumbs}
      tabs={basicTabs}
      defaultTab="general"
    />
  </div>
</ComponentExample>

<h3>With Actions</h3>
<ComponentExample code={actionsCode}>
  <div class="w-full">
    <PageHeader
      breadcrumbs={actionsBreadcrumbs}
      tabs={actionsTabs}
      defaultTab="overview"
    >
      <Button variant="primary" size="base">Deploy</Button>
    </PageHeader>
  </div>
</ComponentExample>

<h3>With Title</h3>
<ComponentExample code={titleCode}>
  <PageHeader breadcrumbs={titleBreadcrumbs} title="Page title" />
</ComponentExample>

<h3>With Title and Description</h3>
<ComponentExample code={titleDescriptionCode}>
  <PageHeader
    breadcrumbs={titleBreadcrumbs}
    title="Page title"
    description="Action-led, value-oriented description of what this page does. Optional second sentence with use cases or prerequisites."
  />
</ComponentExample>

<h3>Complete Example</h3>
<p>Combining breadcrumbs, title, description, tabs, and actions.</p>
<ComponentExample code={completeCode}>
  <div class="w-full">
    <PageHeader
      breadcrumbs={titleBreadcrumbs}
      title="Page title"
      description="Action-led, value-oriented description of what this page does."
      tabs={completeTabs}
      defaultTab="overview"
    >
      {@render completeActions()}
    </PageHeader>
  </div>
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
