<script>
  import { Link } from '@dxd/kumo';
</script>

<Link
  href="#"
  variant="inline"
>
  {#snippet render(props)}
    <a {...props} data-router-link>Dashboard (via render)</a>
  {/snippet}
</Link>
