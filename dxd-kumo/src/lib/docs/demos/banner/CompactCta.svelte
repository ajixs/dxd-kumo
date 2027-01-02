<script>
  import { Banner } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';
</script>

<Banner
  size="sm"
  description="A DNS record for puppies.cloudflare.dev already exists in this zone."
>
  {#snippet action()}
    <Banner.Action>Manage DNS</Banner.Action>
    <Banner.Action variant="ghost" aria-label="Dismiss">
      <Icon name="x" />
    </Banner.Action>
  {/snippet}
</Banner>
