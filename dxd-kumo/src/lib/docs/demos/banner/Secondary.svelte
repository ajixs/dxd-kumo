<script>
  import { Banner } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';
</script>

<Banner variant="secondary" title="Maintenance scheduled" description="This service will be unavailable for 10 minutes.">
  {#snippet icon()}<Icon name="info" />{/snippet}
</Banner>
