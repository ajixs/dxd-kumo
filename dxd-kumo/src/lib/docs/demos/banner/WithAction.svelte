<script>
  import { Banner } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';
</script>

<div class="w-full space-y-3">
  <Banner title="Update available" description="A new version is ready to install.">
    {#snippet icon()}<Icon name="info" />{/snippet}
    {#snippet action()}
      <Banner.Action>Update</Banner.Action>
      <Banner.Action variant="ghost" aria-label="Dismiss">
        {#snippet icon()}<Icon name="x" />{/snippet}
      </Banner.Action>
    {/snippet}
  </Banner>
  <Banner variant="error" title="Save failed" description="We couldn't save your changes. Please try again.">
    {#snippet icon()}<Icon name="warning-circle" />{/snippet}
    {#snippet action()}
      <Banner.Action>Retry</Banner.Action>
      <Banner.Action variant="ghost" aria-label="Dismiss">
        {#snippet icon()}<Icon name="x" />{/snippet}
      </Banner.Action>
    {/snippet}
  </Banner>
  <Banner variant="alert" title="Save failed" description="We couldn't save your changes. Please try again.">
    {#snippet icon()}<Icon name="warning-circle" />{/snippet}
    {#snippet action()}
      <Banner.Action>Retry</Banner.Action>
      <Banner.Action variant="ghost" aria-label="Dismiss">
        {#snippet icon()}<Icon name="x" />{/snippet}
      </Banner.Action>
    {/snippet}
  </Banner>
  <Banner variant="secondary" title="Save failed" description="We couldn't save your changes. Please try again.">
    {#snippet icon()}<Icon name="warning-circle" />{/snippet}
    {#snippet action()}
      <Banner.Action>Retry</Banner.Action>
      <Banner.Action variant="ghost" aria-label="Dismiss">
        {#snippet icon()}<Icon name="x" />{/snippet}
      </Banner.Action>
    {/snippet}
  </Banner>
</div>
