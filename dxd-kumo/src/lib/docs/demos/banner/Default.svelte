<script>
  import { Banner } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';
</script>

<Banner title="Update available" description="A new version is ready to install.">
  {#snippet icon()}<Icon name="info" />{/snippet}
</Banner>
