<script>
  import { Banner } from '@dxd/kumo';
  import { Link } from '@dxd/kumo';
</script>

<Banner
  size="sm"
  description="A DNS record for puppies.cloudflare.dev already exists in this zone."
>
  {#snippet action()}
    <Link href="#">Manage DNS for puppies.cloudflare.dev</Link>
  {/snippet}
</Banner>
