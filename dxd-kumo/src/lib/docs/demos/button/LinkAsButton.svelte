<script>
  import { Icon, LinkButton } from '@dxd/kumo';
</script>

{#snippet externalIcon()}
  <Icon name="arrow-square-out" size={16} />
{/snippet}

<div class="flex flex-wrap items-center gap-3">
  <LinkButton href="/components/link" variant="secondary">Read Link docs</LinkButton>
  <LinkButton
    href="https://developers.cloudflare.com"
    variant="ghost"
    icon={externalIcon}
    external
  >
    Cloudflare Docs
  </LinkButton>
</div>
