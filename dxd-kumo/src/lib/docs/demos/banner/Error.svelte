<script>
  import { Banner } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';
</script>

<Banner variant="error" title="Save failed" description="We couldn't save your changes. Please try again.">
  {#snippet icon()}<Icon name="warning-circle" />{/snippet}
</Banner>
