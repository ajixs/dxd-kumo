<script>
  // Docs page for the Breadcrumbs component — mirrors upstream
  // packages/kumo-docs-astro/src/pages/components/breadcrumbs.mdx
  // and its demos in BreadcrumbsDemo.tsx.
  import Breadcrumbs from '../custom/breadcrumbs-compound.js';
  import Icon from '../custom/Icon.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const barrelCode = `import { Breadcrumbs } from '@dxd/kumo';`;
  const granularCode = `import { Breadcrumbs } from '@dxd/kumo/components/breadcrumbs';`;
  const usageCode = `<Breadcrumbs>
  <Breadcrumbs.Link href="/">Home</Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Link href="/docs">Docs</Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Current>Breadcrumbs</Breadcrumbs.Current>
</Breadcrumbs>`;
  const withIconsCode = `<Breadcrumbs>
  <Breadcrumbs.Link href="#">
    Home
  </Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Link href="#">Projects</Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Current>Current Project</Breadcrumbs.Current>
</Breadcrumbs>`;
  const loadingCode = `<Breadcrumbs>
  <Breadcrumbs.Link href="#">
    Home
  </Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Link href="#">Docs</Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Current loading />
</Breadcrumbs>`;
  const rootCode = `<Breadcrumbs>
  <Breadcrumbs.Current>
    Worker Analytics
  </Breadcrumbs.Current>
</Breadcrumbs>`;
  const clipboardCode = `<Breadcrumbs>
  <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Current>Breadcrumbs</Breadcrumbs.Current>
  <Breadcrumbs.Clipboard text="#" />
</Breadcrumbs>`;
</script>

<h1>Breadcrumbs</h1>
<p>
  A navigation component that shows the current page's location within a navigational hierarchy.
</p>

<!-- Hero: breadcrumbs with icons -->
<ComponentExample code={withIconsCode} controlled>
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">
      {#snippet icon()}<Icon name="house" />{/snippet}
      Home
    </Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Link href="#">Projects</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>Current Project</Breadcrumbs.Current>
  </Breadcrumbs>
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Basic</h3>
<ComponentExample code={usageCode} controlled>
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Link href="#">Docs</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>Breadcrumbs</Breadcrumbs.Current>
  </Breadcrumbs>
</ComponentExample>

<h3>Loading</h3>
<ComponentExample code={loadingCode} controlled>
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">
      {#snippet icon()}<Icon name="house" />{/snippet}
      Home
    </Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Link href="#">Docs</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current loading />
  </Breadcrumbs>
</ComponentExample>

<h3>Root</h3>
<ComponentExample code={rootCode} controlled>
  <Breadcrumbs>
    <Breadcrumbs.Current>
      {#snippet icon()}<Icon name="house" />{/snippet}
      Worker Analytics
    </Breadcrumbs.Current>
  </Breadcrumbs>
</ComponentExample>

<h3>Clipboard</h3>
<ComponentExample code={clipboardCode} controlled>
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>Breadcrumbs</Breadcrumbs.Current>
    <Breadcrumbs.Clipboard text="#" />
  </Breadcrumbs>
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Breadcrumbs" />
<PropsTable component="Breadcrumbs.Link" />
<PropsTable component="Breadcrumbs.Current" />
<PropsTable component="Breadcrumbs.Separator" />
<PropsTable component="Breadcrumbs.Clipboard" />
