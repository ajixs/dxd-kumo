<script>
  // Minimal host for the Tooltip audit.
  import { Button, Tooltip, TooltipProvider } from '../../src/lib/custom/index.js';
</script>

<TooltipProvider>
  <Tooltip content="Add">
    {#snippet child({ props })}
      <Button {...props} shape="square" aria-label="Add">+</Button>
    {/snippet}
  </Tooltip>
</TooltipProvider>
