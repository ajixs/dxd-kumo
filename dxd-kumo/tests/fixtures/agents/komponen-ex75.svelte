<script>
  import { Button, Tooltip } from '@dxd/kumo';
</script>

{#snippet child({ props })}
  <Button {...props} variant="secondary">Near left edge</Button>
{/snippet}

<Tooltip content="Add new item" {child} />
