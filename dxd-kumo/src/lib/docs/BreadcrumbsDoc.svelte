<script>
  // Docs page for the Breadcrumbs component — mirrors upstream
  // packages/kumo-docs-astro/src/pages/components/breadcrumbs.mdx
  // and its demos in BreadcrumbsDemo.tsx.
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import BreadcrumbsUsage from './demos/breadcrumbs/Usage.svelte';
  import BreadcrumbsWithIcons from './demos/breadcrumbs/WithIcons.svelte';
  import BreadcrumbsLoading from './demos/breadcrumbs/Loading.svelte';
  import BreadcrumbsRoot from './demos/breadcrumbs/Root.svelte';
  import BreadcrumbsClipboard from './demos/breadcrumbs/Clipboard.svelte';
  import usageCode from './demos/breadcrumbs/Usage.svelte?raw';
  import withIconsCode from './demos/breadcrumbs/WithIcons.svelte?raw';
  import loadingCode from './demos/breadcrumbs/Loading.svelte?raw';
  import rootCode from './demos/breadcrumbs/Root.svelte?raw';
  import clipboardCode from './demos/breadcrumbs/Clipboard.svelte?raw';

  // Upstream `extract-demo-snippet.ts` prepends only the imports each demo uses,
  // so every snippet on the docs site is copy-paste runnable. These must match.

  const barrelCode = `import { Breadcrumbs } from '@dxd/kumo';`;





</script>

<h1>Breadcrumbs</h1>
<p>
  A navigation component that shows the current page's location within a navigational hierarchy.
</p>

<!-- Hero: breadcrumbs with icons -->
<ComponentExample code={withIconsCode}>
  <BreadcrumbsWithIcons />
</ComponentExample>

<h2>Installation</h2>
<Snippet code={barrelCode} lang="js" />

<h2>Usage</h2>
<ComponentExample code={usageCode}>
  <BreadcrumbsUsage />
</ComponentExample>

<h2>Examples</h2>

<h3>Basic</h3>
<ComponentExample code={usageCode}>
  <BreadcrumbsUsage />
</ComponentExample>

<h3>Loading</h3>
<ComponentExample code={loadingCode}>
  <BreadcrumbsLoading />
</ComponentExample>

<h3>Root</h3>
<ComponentExample code={rootCode}>
  <BreadcrumbsRoot />
</ComponentExample>

<h3>Clipboard</h3>
<ComponentExample code={clipboardCode}>
  <BreadcrumbsClipboard />
</ComponentExample>

<h2>API Reference</h2>

<h3>Breadcrumbs</h3>
<PropsTable component="Breadcrumbs" />

<h3>Breadcrumbs.Link</h3>
<PropsTable component="Breadcrumbs.Link" />

<h3>Breadcrumbs.Current</h3>
<PropsTable component="Breadcrumbs.Current" />

<h3>Breadcrumbs.Separator</h3>
<PropsTable component="Breadcrumbs.Separator" />

<h3>Breadcrumbs.Clipboard</h3>
<PropsTable component="Breadcrumbs.Clipboard" />
