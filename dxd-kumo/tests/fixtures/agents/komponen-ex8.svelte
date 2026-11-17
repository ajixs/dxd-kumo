<script>
  import { Banner, Link } from '@dxd/kumo';
</script>

<Banner size="sm" description="A DNS record already exists in this zone.">
  {#snippet action()}
    <Link href="#">Manage DNS</Link>
  {/snippet}
</Banner>
