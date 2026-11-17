<script>
  // Host for the Link audit: variants, external detection, render escape hatch,
  // ExternalIcon and the to/href deprecation.
  import { Link } from '../../src/lib/custom/index.js';

  let { mode = 'variant', variant = 'inline', href = '#' } = $props();
</script>

{#snippet routerLink({ props })}
  <button {...props} data-testid="router-link">Dashboard (via render)</button>
{/snippet}

{#if mode === 'variant'}
  <Link {variant} {href}>Link text</Link>
{:else if mode === 'external'}
  <Link href="https://cloudflare.com" target="_blank" rel="noopener noreferrer">
    Visit Cloudflare
  </Link>
{:else if mode === 'externalIcon'}
  <Link href="https://cloudflare.com" target="_blank" rel="noopener noreferrer">
    Visit Cloudflare <Link.ExternalIcon />
  </Link>
{:else if mode === 'render'}
  <Link href="/dashboard" render={routerLink}>Dashboard (via render)</Link>
{:else if mode === 'toDeprecated'}
  <Link to="/legacy">Legacy destination</Link>
{:else if mode === 'plainHref'}
  <Link href="/docs">Docs</Link>
{:else if mode === 'currentInBanner'}
  <div class="bg-kumo-danger text-white"><Link variant="current" href="#">Current color link</Link></div>
{/if}
