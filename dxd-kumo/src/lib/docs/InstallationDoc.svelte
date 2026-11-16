<script>
  import Snippet from './Snippet.svelte';

  const npmCode = `npm install @dxd/kumo`;
  const pnpmCode = `pnpm add @dxd/kumo`;
  const yarnCode = `yarn add @dxd/kumo`;
  const peersCode = `# Runtime dependencies are installed automatically:
#   bits-ui, d3-geo, echarts, shiki, tailwind-merge, svelte-toolbelt

# You provide the framework + the Tailwind toolchain:
pnpm add -D svelte tailwindcss @tailwindcss/vite`;
  const mainImportCode = `import { Button, Input, LayerCard } from '@dxd/kumo';`;
  const granularImportCode = `import { Button } from '@dxd/kumo/components/button';
import { Input } from '@dxd/kumo/components/input';`;
  const barrelPrimitivesCode = `// Import multiple primitives at once
import { Popover, Slider, Accordion } from 'bits-ui';`;
  const granularPrimitivesCode = `// Import individual primitives for better tree-shaking
import { Popover } from 'bits-ui';
import { Slider } from 'bits-ui';
import { Accordion } from 'bits-ui';`;
  const tailwindCssCode = `/* app.css or main.css */
@import "tailwindcss";
@import "@dxd/kumo/styles/tailwind";

/* Tailwind must also scan Kumo's component sources, because the components use
   utility classes that do not appear in your own markup. */
@source "../node_modules/@dxd/kumo/src/lib/custom/**/*.{js,svelte}";

/* Your custom styles */`;
  const standaloneCode = `// In your app entry point (e.g., main.js, main.ts)
import "@dxd/kumo/styles/standalone";`;
  const isolateCssCode = `/* The element that wraps your entire app, e.g. #root or #app */
.root {
  isolation: isolate;
}`;
  const isolateTailwindCode = `<div id="root" class="isolate">
  <!-- Your app -->
</div>`;
  const usageCssCode = `@source "../node_modules/@dxd/kumo/src/**/*.{js,svelte}";
@import "@dxd/kumo/styles/tailwind";
@import "tailwindcss";`;
  const usageAppCode = `<script>
  import { Button, Input, LayerCard } from '@dxd/kumo';
  import './app.css';
<\/script>

<LayerCard class="rounded-lg p-6">
  <h1 class="mb-4 text-2xl font-bold">Welcome to Kumo</h1>
  <Input placeholder="Enter your name..." class="mb-4" />
  <Button variant="primary">Submit</Button>
</LayerCard>`;
  const componentImportCode = `import { Button, Input, Dialog } from '@dxd/kumo';`;
  const blockInstallCode = `# Install the package (blocks ship inside it)
npm install @dxd/kumo`;
  const blockImportCode = `import { PageHeader } from '@dxd/kumo/components/page-header';`;
  const utilitiesCode = `import { cn, safeRandomId, LinkProvider } from '@dxd/kumo';

// Merge class names with Tailwind
const className = cn('base-class', condition && 'conditional-class');

// Collision-resistant id (crypto.randomUUID with a v4 fallback)
const id = safeRandomId();`;
</script>

<h1>Installation</h1>
<p>Get started with Kumo by installing the package and importing components.</p>

<h2>NPM Registry</h2>
<p>
  The <code>@dxd/kumo</code> package is published to the public npm registry. No
  special configuration is required for installation.
</p>

<h2>Install Package</h2>
<p>Install Kumo using your preferred package manager.</p>

<h4>npm</h4>
<Snippet code={npmCode} lang="bash" />

<h4>pnpm</h4>
<Snippet code={pnpmCode} lang="bash" />

<h4>yarn</h4>
<Snippet code={yarnCode} lang="bash" />

<h4>Peer Dependencies</h4>
<p>
  Kumo requires the following peer dependencies. Most Svelte projects will already
  have these installed:
</p>
<Snippet code={peersCode} lang="bash" />

<h2>Import Components</h2>
<p>
  Import components from the main package or use granular imports for better
  tree-shaking:
</p>

<h4>Main Package Import</h4>
<Snippet code={mainImportCode} lang="js" />

<h4>Granular Import (Recommended)</h4>
<Snippet code={granularImportCode} lang="js" />

<h2>Base UI Primitives</h2>
<p>
  Upstream Kumo is built on top of <a href="https://base-ui.com">Base UI</a>, a
  library of unstyled, accessible React components. This port uses
  <a href="https://bits-ui.com">bits-ui</a>, its Svelte equivalent. For advanced use
  cases where you need access to the underlying primitives, import them directly
  from <code>bits-ui</code>:
</p>

<h4>Barrel Import (Convenient)</h4>
<Snippet code={barrelPrimitivesCode} lang="js" />

<h4>Granular Imports (Recommended for Performance)</h4>
<Snippet code={granularPrimitivesCode} lang="js" />
<p>
  Granular imports result in smaller bundle sizes by only including the primitives
  you actually use.
</p>

<div class="my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle break-words">
  <strong>Available Primitives:</strong> Layout · Accordion, Collapsible, Separator,
  ScrollArea, Toolbar — Overlays · AlertDialog, Dialog, Popover, PreviewCard,
  Tooltip, Toast — Menus · Menu, Menubar, ContextMenu, NavigationMenu — Form
  Controls · Autocomplete, Button, Checkbox, CheckboxGroup, Combobox, Input,
  NumberField, Radio, RadioGroup, Select, Slider, Switch, Toggle, ToggleGroup — Form
  Structure · Field, Fieldset, Form — Display · Avatar, Meter, Progress, Tabs
</div>

<div class="my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle break-words">
  <strong>Note:</strong> Prefer using styled Kumo components when available.
  Primitives are intended for building custom components that aren't yet available in
  Kumo, or for cases requiring fine-grained control over styling and behavior.
</div>

<h2>Import Styles</h2>
<p>Kumo provides two CSS distribution options depending on your setup:</p>

<h3>For Tailwind CSS Users (Recommended)</h3>
<p>
  If your application uses Tailwind CSS, add Kumo's source files to your content
  configuration and import the styles. <strong>Import order matters</strong> — Kumo
  styles must come before <code>@import "tailwindcss"</code> so that Kumo's theme
  tokens are registered first:
</p>

<div class="my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle break-words">
  <strong>Important:</strong> Tailwind CSS v4 does not scan
  <code>node_modules/</code> by default. You must add a <code>@source</code>
  directive so Tailwind can discover the utility classes used by Kumo components.
  Without this, components may render with missing styles (e.g. Dialogs not
  centered).
</div>

<Snippet code={tailwindCssCode} lang="css" />

<div class="my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle break-words">
  The <code>@source</code> path is relative to your CSS file. Adjust it based on your
  project structure — e.g. if your CSS is in <code>src/styles/</code>, you may need
  <code>../../node_modules/@dxd/kumo/src/**/*.&#123;js,svelte&#125;</code>.
</div>

<p>
  Note: You can also use the default export <code>@dxd/kumo/styles</code> which is
  equivalent to <code>styles/tailwind</code>.
</p>

<h3>For Non-Tailwind Users (Standalone)</h3>
<p>
  If your application doesn't use Tailwind CSS, use the standalone build which
  includes all compiled styles:
</p>
<Snippet code={standaloneCode} lang="js" />
<p>
  The standalone build is a pre-compiled stylesheet — all Tailwind utilities the
  components use, plus the design tokens and component CSS, already resolved. No
  Tailwind configuration needed.
</p>
<p>
  It is generated at build time by <code>npm run build:styles</code>, which
  compiles <code>src/lib/styles/standalone.css</code> into
  <code>dist/styles/standalone.css</code>. Import the built file, not the source.
</p>

<h2>Isolate Your App Root</h2>
<p>
  Kumo's floating components (<code>Select</code>, <code>Combobox</code>,
  <code>Dropdown</code>, <code>Popover</code>, <code>Tooltip</code>,
  <code>Dialog</code>, and others) render their popups in a portal at the end of
  <code>document.body</code>. Because Kumo doesn't apply a <code>z-index</code> to
  these popups, any positive <code>z-index</code> in your own layout (a sticky
  header, for example) can paint above an open popup.
</p>
<p>
  To prevent this, add <code>isolation: isolate</code> to your application's root
  element, as
  <a href="https://base-ui.com/react/overview/quick-start#portals">
    Base UI recommends
  </a>:
</p>
<Snippet code={isolateCssCode} lang="css" />
<p>Or with Tailwind:</p>
<Snippet code={isolateTailwindCode} lang="svelte" />
<p>
  This creates a separate stacking context for your app's content, so portaled popups
  always appear on top regardless of the <code>z-index</code> values used inside your
  layout. Apply it to the element that wraps your app's content, not to
  <code>&lt;body&gt;</code> — isolating the body would put the portals inside the
  same stacking context and defeat the purpose.
</p>

<div class="my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle break-words">
  If you find yourself reaching for <code>z-index</code> to get a Kumo popup to show
  above your own UI, that's a sign something is off. The fix is almost always
  isolating your app root as shown above, not raising the popup's
  <code>z-index</code> or targeting Base UI's internal data attributes.
</div>

<h2>Usage Example</h2>
<p>Here's a complete example of using Kumo components with Tailwind CSS:</p>

<h4>CSS File (app.css)</h4>
<Snippet code={usageCssCode} lang="css" />
<p>
  Note: The <code>@source</code> path is relative to your CSS file. Adjust it based
  on your project structure.
</p>

<h4>Component File (App.svelte)</h4>
<Snippet code={usageAppCode} lang="svelte" />

<h2>Blocks vs Components</h2>
<p>Kumo provides two types of building blocks for your application:</p>

<h3>Components (NPM Exports)</h3>
<p>
  Components are published as NPM exports and can be imported directly from the
  package. These are the core UI primitives like <code>Button</code>,
  <code>Input</code>, and <code>Dialog</code>.
</p>
<Snippet code={componentImportCode} lang="js" />
<p>
  Use components when you need consistent, pre-styled UI primitives that integrate
  seamlessly with your application. Components are versioned, tree-shakeable, and
  receive automatic updates.
</p>

<h3>Blocks (Package Installation)</h3>
<p>
  Blocks are higher-level compositions (like <code>PageHeader</code> and
  <code>ResourceListPage</code>). Upstream Kumo installs them via the CLI; in this
  port they ship inside the package, so you install and import them like any other
  module and get full ownership of the code to customize.
</p>
<Snippet code={blockInstallCode} lang="bash" />
<p>
  After installation, blocks are imported from the package. Their source is yours to
  customize as needed.
</p>
<Snippet code={blockImportCode} lang="js" />

<div class="my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle break-words">
  <strong>When to use blocks:</strong>
  <ul class="mt-2 space-y-1 text-sm">
    <li>You need to customize the component beyond props</li>
    <li>You want full control over the implementation</li>
    <li>You're building application-specific layouts</li>
    <li>You prefer copy-paste over package dependencies for certain code</li>
  </ul>
</div>

<h2>Utilities</h2>
<p>Kumo also exports utility functions for common tasks:</p>
<Snippet code={utilitiesCode} lang="js" />
