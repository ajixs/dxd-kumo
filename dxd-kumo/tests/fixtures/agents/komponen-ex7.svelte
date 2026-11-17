<script>
  import { Banner, Icon } from '@dxd/kumo';
</script>

<Banner title="Update available" description="A new version is ready to install.">
  {#snippet action()}
    <Banner.Action>Update</Banner.Action>
    <Banner.Action variant="ghost" aria-label="Dismiss">
      {#snippet icon()}<Icon name="x" />{/snippet}
    </Banner.Action>
  {/snippet}
</Banner>
