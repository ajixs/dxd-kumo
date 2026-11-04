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
  <CloudflareLogo variant="glyph" color={color} class="h-4 w-auto" />
  <span>
    Powered by <span class="font-semibold">Cloudflare</span>
  </span>
</a>
