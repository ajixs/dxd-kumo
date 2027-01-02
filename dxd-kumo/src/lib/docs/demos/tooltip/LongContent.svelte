<script>
  import { Button, Tooltip, TooltipProvider } from '@dxd/kumo';

  const longContent =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.';
</script>

{#snippet leftChild({ props })}
  <Button {...props} variant="secondary">Near left edge</Button>
{/snippet}

{#snippet centerChild({ props })}
  <Button {...props} variant="secondary">Centered</Button>
{/snippet}

{#snippet rightChild({ props })}
  <Button {...props} variant="secondary">Near right edge</Button>
{/snippet}

<TooltipProvider>
<div class="flex w-full flex-wrap justify-between gap-2">
  <Tooltip content={longContent} side="bottom" child={leftChild} />
  <Tooltip content={longContent} side="bottom" child={centerChild} />
  <Tooltip content={longContent} side="bottom" child={rightChild} />
</div>
</TooltipProvider>
