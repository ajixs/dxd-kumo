<script>
  import { Banner } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';
</script>

<div class="w-full space-y-3">
  <Banner title="Update available" description="A new version is ready to install.">
    {#snippet icon()}<Icon name="info" />{/snippet}
  </Banner>
  <Banner variant="alert" title="Session expiring" description="Your session will expire in 5 minutes.">
    {#snippet icon()}<Icon name="warning" />{/snippet}
  </Banner>
  <Banner variant="error" title="Save failed" description="We couldn't save your changes. Please try again.">
    {#snippet icon()}<Icon name="warning-circle" />{/snippet}
  </Banner>
  <Banner variant="secondary" title="Maintenance scheduled" description="This service will be unavailable for 10 minutes.">
    {#snippet icon()}<Icon name="info" />{/snippet}
  </Banner>
</div>
