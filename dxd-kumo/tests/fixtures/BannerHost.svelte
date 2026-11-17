<script>
  // Host for the Banner audit: sizes, variants, and action placement.
  import { Banner, Icon, Link } from '../../src/lib/custom/index.js';

  let {
    size = 'base',
    variant = 'default',
    withLinkAction = false,
    withButtonAction = false,
  } = $props();
</script>

<Banner {size} {variant} title="Heads up" description="A DNS record already exists in this zone.">
  {#snippet icon()}<Icon name="info" />{/snippet}
  {#snippet action()}
    {#if withLinkAction}
      <Link href="#">Manage DNS</Link>
    {:else if withButtonAction}
      <Banner.Action>Manage DNS</Banner.Action>
    {/if}
  {/snippet}
</Banner>
