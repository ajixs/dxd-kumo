<script>
  import { Link } from '@dxd/kumo';

  let { children } = $props();
</script>

{#snippet routerLink({ props })}
  <button {...props}>Dashboard</button>
{/snippet}

<Link href="/dashboard" render={routerLink}>Dashboard</Link>
