<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import CloudflareLogoBasic from './demos/cloudflare-logo/Basic.svelte';
  import CloudflareLogoGlyphOnly from './demos/cloudflare-logo/GlyphOnly.svelte';
  import CloudflareLogoColorVariants from './demos/cloudflare-logo/ColorVariants.svelte';
  import CloudflareLogoGlyphColorVariants from './demos/cloudflare-logo/GlyphColorVariants.svelte';
  import CloudflareLogoSizing from './demos/cloudflare-logo/Sizing.svelte';
  import CloudflareLogoBrandAssetsMenu from './demos/cloudflare-logo/BrandAssetsMenu.svelte';
  import PoweredByCloudflareBasic from './demos/cloudflare-logo/PoweredByBasic.svelte';
  import PoweredByCloudflareVariants from './demos/cloudflare-logo/PoweredByVariants.svelte';
  import PoweredByCloudflareFooter from './demos/cloudflare-logo/PoweredByFooter.svelte';
  import basicLogoCode from './demos/cloudflare-logo/Basic.svelte?raw';
  import glyphCode from './demos/cloudflare-logo/GlyphOnly.svelte?raw';
  import colorsCode from './demos/cloudflare-logo/ColorVariants.svelte?raw';
  import glyphColorsCode from './demos/cloudflare-logo/GlyphColorVariants.svelte?raw';
  import sizesCode from './demos/cloudflare-logo/Sizing.svelte?raw';
  import brandMenuCode from './demos/cloudflare-logo/BrandAssetsMenu.svelte?raw';
  import poweredByBasicCode from './demos/cloudflare-logo/PoweredByBasic.svelte?raw';
  import poweredByVariantsCode from './demos/cloudflare-logo/PoweredByVariants.svelte?raw';
  import poweredByFooterCode from './demos/cloudflare-logo/PoweredByFooter.svelte?raw';
  import { generateCloudflareLogoSvg } from '../custom/cloudflare-logo.js';
  import { copyText } from '../custom/clipboard.js';

  let copied = $state(false);

  const barrelCode = `import { CloudflareLogo } from '@dxd/kumo';`;
  const granularCode = `import { CloudflareLogo } from '@dxd/kumo/components/cloudflare-logo';`;
  const usageCode = `<script>
  import { CloudflareLogo } from '@dxd/kumo';
<\/script>

<CloudflareLogo class="w-36" />`;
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

<ComponentExample code={basicLogoCode} controlled>
  <CloudflareLogoBasic />
</ComponentExample>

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
  <CloudflareLogoGlyphOnly />
</ComponentExample>

<h3>Color Variants</h3>
<p>The logo supports three color schemes: brand colors, black, and white.</p>
<ComponentExample code={colorsCode} controlled>
  <CloudflareLogoColorVariants />
</ComponentExample>

<h3>Glyph Color Variants</h3>
<ComponentExample code={glyphColorsCode} controlled>
  <CloudflareLogoGlyphColorVariants />
</ComponentExample>

<h3>Sizing</h3>
<p>
  Size the logo using CSS width classes. The height adjusts automatically to
  maintain aspect ratio.
</p>
<ComponentExample code={sizesCode} controlled>
  <CloudflareLogoSizing />
</ComponentExample>

<h3>Brand Assets Menu</h3>
<p>
  Combine with DropdownMenu to create a brand assets menu. Use <code>generateCloudflareLogoSvg()</code> to
  get copy-paste ready SVG markup.
</p>
<ComponentExample code={brandMenuCode} controlled>
  <CloudflareLogoBrandAssetsMenu />
</ComponentExample>

<h2>PoweredByCloudflare</h2>
<p>
  A pre-built "Powered by Cloudflare" badge component for footers and attribution.
</p>

<h3>Basic Usage</h3>
<ComponentExample code={poweredByBasicCode} controlled>
  <PoweredByCloudflareBasic />
</ComponentExample>

<h3>Color Variants</h3>
<ComponentExample code={poweredByVariantsCode} controlled>
  <PoweredByCloudflareVariants />
</ComponentExample>

<h3>Footer Example</h3>
<ComponentExample code={poweredByFooterCode} controlled>
  <PoweredByCloudflareFooter />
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
