<script>
  import { Banner } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';
</script>

<Banner variant="alert" title="Review required" description="Please review your billing information before proceeding.">
  {#snippet icon()}<Icon name="warning" />{/snippet}
</Banner>
