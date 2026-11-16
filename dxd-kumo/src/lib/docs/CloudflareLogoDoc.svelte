<script>
  import CloudflareLogo from '../custom/CloudflareLogo.svelte';
  import PoweredByCloudflare from '../custom/PoweredByCloudflare.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import { generateCloudflareLogoSvg } from '../custom/cloudflare-logo.js';
  import { copyText } from '../custom/clipboard.js';

  let copied = $state(false);

  const barrelCode = `import { CloudflareLogo } from '@dxd/kumo';`;
  const granularCode = `import { CloudflareLogo } from '@dxd/kumo/components/cloudflare-logo';`;
  const usageCode = `<script>
  import { CloudflareLogo } from '@dxd/kumo';
<\/script>

<CloudflareLogo class="w-36" />`;
  const glyphCode = `<script>
  import { CloudflareLogo } from '@dxd/kumo';
<\/script>

<CloudflareLogo variant="glyph" class="w-24" />`;
  const colorsCode = `<script>
  import { CloudflareLogo } from '@dxd/kumo';
<\/script>

<div class="flex flex-wrap items-center gap-8">
  <CloudflareLogo class="w-28" color="color" />
  <div class="rounded-lg bg-white p-4">
    <CloudflareLogo class="w-28" color="black" />
  </div>
  <div class="rounded-lg bg-black p-4">
    <CloudflareLogo class="w-28" color="white" />
  </div>
</div>`;
  const glyphColorsCode = `<script>
  import { CloudflareLogo } from '@dxd/kumo';
<\/script>

<div class="flex flex-wrap items-center gap-8">
  <CloudflareLogo variant="glyph" class="w-12" color="color" />
  <div class="rounded-lg bg-white p-4">
    <CloudflareLogo variant="glyph" class="w-12" color="black" />
  </div>
  <div class="rounded-lg bg-black p-4">
    <CloudflareLogo variant="glyph" class="w-12" color="white" />
  </div>
</div>`;
  const sizesCode = `<script>
  import { CloudflareLogo } from '@dxd/kumo';
<\/script>

<div class="flex flex-wrap items-end gap-6">
  <CloudflareLogo class="w-20" />
  <CloudflareLogo class="w-28" />
  <CloudflareLogo class="w-44" />
</div>`;
  const brandMenuCode = `<script>
  import { CloudflareLogo } from '@dxd/kumo';
<\/script>

<div class="flex items-center gap-2">
  <CloudflareLogo variant="glyph" color="color" class="h-5 w-auto" />
  <span>Cloudflare</span>
</div>`;
  const poweredByBasicCode = `<script>
  import { PoweredByCloudflare } from '@dxd/kumo';
<\/script>

<PoweredByCloudflare />`;
  const poweredByVariantsCode = `<script>
  import { PoweredByCloudflare } from '@dxd/kumo';
<\/script>

<div class="flex flex-wrap items-center gap-4">
  <PoweredByCloudflare />
  <PoweredByCloudflare color="black" />
  <div class="rounded-lg bg-black p-3">
    <PoweredByCloudflare color="white" />
  </div>
</div>`;
  const poweredByFooterCode = `<script>
  import { PoweredByCloudflare } from '@dxd/kumo';
<\/script>

<footer class="flex w-full items-center justify-between rounded-lg border border-kumo-hairline bg-kumo-elevated px-6 py-4">
  <span class="text-sm text-kumo-subtle">© 2026 Your Company. All rights reserved.</span>
  <PoweredByCloudflare />
</footer>`;
  const svgCode = `const svg = generateCloudflareLogoSvg({ variant: 'glyph' });
await navigator.clipboard.writeText(svg);`;

  async function copySvg() {
    const svg = generateCloudflareLogoSvg({ variant: 'full' });
    try {
      await copyText(svg);
      copied = true;
      setTimeout(() => (copied = false), 1500);
    } catch {
      // Nothing to copy into — leave the button unchanged.
    }
  }
</script>

<h1>Cloudflare logo</h1>
<p>Cloudflare brand mark in glyph and full wordmark variants, in brand, black, or white.</p>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Glyph Only</h3>
<p>
  Use <code>variant="glyph"</code> to display just the cloud icon without the
  wordmark.
</p>
<ComponentExample code={glyphCode} controlled>
  <CloudflareLogo variant="glyph" class="w-24" />
</ComponentExample>

<h3>Color Variants</h3>
<p>The logo supports three color schemes: brand colors, black, and white.</p>
<ComponentExample code={colorsCode} controlled>
  <div class="flex flex-wrap items-center gap-8">
    <CloudflareLogo class="w-28" color="color" />
    <div class="rounded-lg bg-white p-4">
      <CloudflareLogo class="w-28" color="black" />
    </div>
    <div class="rounded-lg bg-black p-4">
      <CloudflareLogo class="w-28" color="white" />
    </div>
  </div>
</ComponentExample>

<h3>Glyph Color Variants</h3>
<ComponentExample code={glyphColorsCode} controlled>
  <div class="flex flex-wrap items-center gap-8">
    <CloudflareLogo variant="glyph" class="w-12" color="color" />
    <div class="rounded-lg bg-white p-4">
      <CloudflareLogo variant="glyph" class="w-12" color="black" />
    </div>
    <div class="rounded-lg bg-black p-4">
      <CloudflareLogo variant="glyph" class="w-12" color="white" />
    </div>
  </div>
</ComponentExample>

<h3>Sizing</h3>
<p>
  Size the logo using CSS width classes. The height adjusts automatically to
  maintain aspect ratio.
</p>
<ComponentExample code={sizesCode} controlled>
  <div class="flex flex-wrap items-end gap-6">
    <CloudflareLogo class="w-20" />
    <CloudflareLogo class="w-28" />
    <CloudflareLogo class="w-44" />
  </div>
</ComponentExample>

<h3>Brand Assets Menu</h3>
<p>
  Combine with DropdownMenu to create a brand assets menu. Use <code>generateCloudflareLogoSvg()</code> to
  get copy-paste ready SVG markup.
</p>
<ComponentExample code={brandMenuCode} controlled>
  <div class="flex items-center gap-2">
    <CloudflareLogo variant="glyph" color="color" class="h-5 w-auto" />
    <span>Cloudflare</span>
  </div>
</ComponentExample>

<h2>PoweredByCloudflare</h2>
<p>
  A pre-built "Powered by Cloudflare" badge component for footers and attribution.
</p>

<h3>Basic Usage</h3>
<ComponentExample code={poweredByBasicCode} controlled>
  <PoweredByCloudflare />
</ComponentExample>

<h3>Color Variants</h3>
<ComponentExample code={poweredByVariantsCode} controlled>
  <div class="flex flex-wrap items-center gap-4">
    <PoweredByCloudflare />
    <PoweredByCloudflare color="black" />
    <div class="rounded-lg bg-black p-3">
      <PoweredByCloudflare color="white" />
    </div>
  </div>
</ComponentExample>

<h3>Footer Example</h3>
<ComponentExample code={poweredByFooterCode} controlled>
  <footer class="flex w-full items-center justify-between rounded-lg border border-kumo-hairline bg-kumo-elevated px-6 py-4">
    <span class="text-sm text-kumo-subtle">© 2026 Your Company. All rights reserved.</span>
    <PoweredByCloudflare />
  </footer>
</ComponentExample>

<h2>SVG Generation</h2>
<p><code>generateCloudflareLogoSvg()</code> returns SVG markup for non-Svelte contexts, such as copying to the clipboard.</p>
<Snippet code={svgCode} lang="js" />
<div class="mt-3">
  <button type="button" class="rounded-lg bg-kumo-fill px-3 py-1.5 text-sm font-medium text-kumo-default cursor-pointer" onclick={copySvg}>
    {copied ? 'Copied' : 'Copy full logo SVG'}
  </button>
</div>

<h2>API Reference</h2>
<PropsTable component="CloudflareLogo" />

<h3>PoweredByCloudflare</h3>
<p>
  Extends <code>HTMLAnchorElement</code> and accepts all standard anchor attributes.
</p>
<PropsTable component="PoweredByCloudflare" />
