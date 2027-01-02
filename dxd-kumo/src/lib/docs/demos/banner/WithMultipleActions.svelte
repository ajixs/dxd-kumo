<script>
  import { Banner } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';
</script>

<div class="w-full space-y-3 overflow-x-auto">
  <Banner variant="error" title="Your account is 90 days past due." description="Pay now to avoid interruption.">
    {#snippet icon()}<Icon name="warning" />{/snippet}
    {#snippet action()}
      <Banner.Action>Pay now</Banner.Action>
      <Banner.Action variant="secondary">Go to billing</Banner.Action>
    {/snippet}
  </Banner>
</div>
