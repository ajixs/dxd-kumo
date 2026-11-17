<script>
  import { cn } from '../../utils/cn.js';
  import CloudflareLogo from './CloudflareLogo.svelte';

  let {
    color = 'color',
    href = 'https://www.cloudflare.com',
    class: klass = '',
    ...rest
  } = $props();
</script>

<a
  href={href}
  target="_blank"
  rel="noopener noreferrer"
  data-kumo-component="PoweredByCloudflare"
  class={cn(
    // Base badge styles
    'inline-flex items-center gap-2 rounded-lg py-2 pr-3 pl-2.5 text-sm font-medium',
    'ring-1 transition-all ring-inset hover:shadow-sm',
    // Color variants using semantic tokens
    color === 'color' &&
      'bg-kumo-base text-kumo-default ring-kumo-hairline',
    color === 'black' && 'bg-white text-black ring-black/20',
    color === 'white' && 'bg-black text-white ring-white/20',
    klass
  )}
  {...rest}
>
  <!--
    aria-hidden="true" is a deliberate addition. CloudflareLogo renders
    <svg role="img" aria-label="Cloudflare logo">, so without this the link's
    accessible name becomes "Cloudflare logo Powered by Cloudflare" — the glyph's
    label prepended to the real text. Measured in the browser's accessibility
    tree before the fix. Upstream has the same duplication
    (cloudflare-logo.tsx:278 puts the labelled glyph inside the labelled link).
    The glyph here is decorative: the text beside it already says "Powered by
    Cloudflare", so the image adds nothing and must not be announced.
  -->
  <CloudflareLogo variant="glyph" color={color} class="h-4 w-auto" aria-hidden="true" />
  <span>
    Powered by <span class="font-semibold">Cloudflare</span>
  </span>
</a>
