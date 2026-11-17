<script>
  import { LinkButton, Icon } from '@dxd/kumo';
</script>

{#snippet externalIcon()}
  <Icon name="arrow-square-out" size={16} />
{/snippet}

<LinkButton href="/components/link" variant="secondary">Read docs</LinkButton>
<LinkButton href="https://developers.cloudflare.com" variant="ghost"
  icon={externalIcon} external>
  Cloudflare Docs
</LinkButton>
