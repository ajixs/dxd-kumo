<script>
  import { Button, Tooltip, TooltipProvider } from '@dxd/kumo';
</script>

{#snippet child({ props })}
  <Button {...props} shape="square" aria-label="Add">+</Button>
{/snippet}

<TooltipProvider>
  <Tooltip content="Add new item" {child} />
</TooltipProvider>
