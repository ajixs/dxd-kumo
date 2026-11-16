<script>
  // Docs page for the Breadcrumbs component — mirrors upstream
  // packages/kumo-docs-astro/src/pages/components/breadcrumbs.mdx
  // and its demos in BreadcrumbsDemo.tsx.
  import Breadcrumbs from '../custom/breadcrumbs-compound.js';
  import Icon from '../custom/Icon.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  // Upstream `extract-demo-snippet.ts` prepends only the imports each demo uses,
  // so every snippet on the docs site is copy-paste runnable. These must match.
  const IMPORT_BC = `import { Breadcrumbs } from '@dxd/kumo';`;
  const IMPORT_ICON = `import { Icon } from '@dxd/kumo';`;

  const barrelCode = `import { Breadcrumbs } from '@dxd/kumo';`;

  const usageCode = `<script>
  ${IMPORT_BC}
<\/script>

<Breadcrumbs>
  <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Link href="#">Docs</Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Current>Breadcrumbs</Breadcrumbs.Current>
</Breadcrumbs>`;

  const withIconsCode = `<script>
  ${IMPORT_BC}
  ${IMPORT_ICON}
<\/script>

<Breadcrumbs>
  <Breadcrumbs.Link href="#">
    {#snippet icon()}<Icon name="house" />{/snippet}
    Home
  </Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Link href="#">Projects</Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Current>Current Project</Breadcrumbs.Current>
</Breadcrumbs>`;

  const loadingCode = `<script>
  ${IMPORT_BC}
  ${IMPORT_ICON}
<\/script>

<Breadcrumbs>
  <Breadcrumbs.Link href="#">
    {#snippet icon()}<Icon name="house" />{/snippet}
    Home
  </Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Link href="#">Docs</Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Current loading />
</Breadcrumbs>`;

  const rootCode = `<script>
  ${IMPORT_BC}
  ${IMPORT_ICON}
<\/script>

<Breadcrumbs>
  <Breadcrumbs.Current>
    {#snippet icon()}<Icon name="house" />{/snippet}
    Worker Analytics
  </Breadcrumbs.Current>
</Breadcrumbs>`;

  const clipboardCode = `<script>
  ${IMPORT_BC}
<\/script>

<Breadcrumbs>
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
<Snippet code={barrelCode} lang="js" />

<h2>Usage</h2>
<ComponentExample code={usageCode} controlled>
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Link href="#">Docs</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>Breadcrumbs</Breadcrumbs.Current>
  </Breadcrumbs>
</ComponentExample>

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
