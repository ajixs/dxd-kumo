<script>
  import CloudflareLogo from '../custom/CloudflareLogo.svelte';
  import PoweredByCloudflare from '../custom/PoweredByCloudflare.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import { generateCloudflareLogoSvg } from '../custom/cloudflare-logo.js';

  let copied = $state(false);

  const barrelCode = `import { CloudflareLogo } from '@dxd/kumo';`;
  const granularCode = `import CloudflareLogo from '@dxd/kumo/components/cloudflare-logo';`;
  const usageCode = `<CloudflareLogo variant="glyph" class="w-12" />`;
  const fullCode = `<CloudflareLogo variant="full" class="w-40" />`;
  const colorsCode = `<CloudflareLogo color="color" class="w-32" />
<CloudflareLogo color="black" class="w-32" />
<CloudflareLogo color="white" class="w-32 bg-black p-2" />`;
  const sizesCode = `<CloudflareLogo variant="glyph" class="w-6" />
<CloudflareLogo variant="glyph" class="w-12" />
<CloudflareLogo variant="glyph" class="w-24" />`;
  const brandMenuCode = `<div class="flex items-center gap-2">
  <CloudflareLogo variant="glyph" color="color" class="h-5 w-auto" />
  <span>Cloudflare</span>
</div>`;
  const poweredByCode = `<PoweredByCloudflare />`;
  const poweredByWhiteCode = `<PoweredByCloudflare color="white" />`;
  const svgCode = `const svg = generateCloudflareLogoSvg({ variant: 'glyph' });
await navigator.clipboard.writeText(svg);`;

  async function copySvg() {
    const svg = generateCloudflareLogoSvg({ variant: 'full' });
    try {
      await navigator.clipboard.writeText(svg);
      copied = true;
      setTimeout(() => (copied = false), 1500);
    } catch {}
  }
</script>

<h1>Cloudflare logo</h1>
<p>Cloudflare brand mark in glyph and full wordmark variants, in brand, black, or white.</p>

<h2>Glyph</h2>
<ComponentExample code={usageCode} controlled>
  <CloudflareLogo variant="glyph" class="w-12" />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Examples</h2>

<h3>Full logo</h3>
<p>The default variant pairs the cloud glyph with the CLOUDFLARE wordmark.</p>
<ComponentExample code={fullCode} controlled>
  <CloudflareLogo variant="full" class="w-40" />
</ComponentExample>

<h3>Colors</h3>
<p>Use <code>color="black"</code> or <code>color="white"</code> for single-color contexts. The wordmark follows <code>currentColor</code>, so it adapts to dark mode.</p>
<ComponentExample code={colorsCode} controlled>
  <CloudflareLogo color="color" class="w-32" />
  <CloudflareLogo color="black" class="w-32" />
  <span class="bg-black p-2"><CloudflareLogo color="white" class="w-32" /></span>
</ComponentExample>

<h3>Sizing</h3>
<p>The logo scales with a width utility on the root SVG.</p>
<ComponentExample code={sizesCode} controlled>
  <CloudflareLogo variant="glyph" class="w-6" />
  <CloudflareLogo variant="glyph" class="w-12" />
  <CloudflareLogo variant="glyph" class="w-24" />
</ComponentExample>

<h3>Brand menu</h3>
<ComponentExample code={brandMenuCode} controlled>
  <div class="flex items-center gap-2">
    <CloudflareLogo variant="glyph" color="color" class="h-5 w-auto" />
    <span>Cloudflare</span>
  </div>
</ComponentExample>

<h3>Powered by Cloudflare</h3>
<p>Use <code>PoweredByCloudflare</code> for a linked attribution badge.</p>
<ComponentExample code={poweredByCode} controlled>
  <PoweredByCloudflare />
</ComponentExample>
<ComponentExample code={poweredByWhiteCode} controlled>
  <span class="bg-black p-3 inline-block rounded-lg"><PoweredByCloudflare color="white" /></span>
</ComponentExample>

<h3>SVG generation</h3>
<p><code>generateCloudflareLogoSvg()</code> returns SVG markup for non-Svelte contexts, such as copying to the clipboard.</p>
<Snippet code={svgCode} lang="js" />
<div class="mt-3">
  <button type="button" class="rounded-lg bg-kumo-fill px-3 py-1.5 text-sm font-medium text-kumo-default cursor-pointer" onclick={copySvg}>
    {copied ? 'Copied' : 'Copy full logo SVG'}
  </button>
</div>

<h2>API Reference</h2>
<PropsTable component="CloudflareLogo" />
<PropsTable component="PoweredByCloudflare" />
