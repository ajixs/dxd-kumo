<script>
  import { Banner } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';
</script>

<Banner variant="alert" title="Session expiring" description="Your session will expire in 5 minutes.">
  {#snippet icon()}<Icon name="warning" />{/snippet}
</Banner>
