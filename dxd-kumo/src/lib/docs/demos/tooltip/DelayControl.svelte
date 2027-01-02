<script>
  import { Button, Tooltip, TooltipProvider } from '@dxd/kumo';
</script>

{#snippet slowChild({ props })}
  <Button {...props} variant="secondary">1s open delay</Button>
{/snippet}

{#snippet lingerChild({ props })}
  <Button {...props} variant="secondary">500ms close delay</Button>
{/snippet}

{#snippet instantChild({ props })}
  <Button {...props} variant="secondary">Instant + 1s close</Button>
{/snippet}

<TooltipProvider>
<div class="flex flex-wrap gap-4">
  <Tooltip content="Opens after 1 second" delay={1000} child={slowChild} />
  <Tooltip content="Stays open 500ms after leaving" closeDelay={500} child={lingerChild} />
  <Tooltip content="Instant open, stays 1s" delay={0} closeDelay={1000} child={instantChild} />
</div>
</TooltipProvider>
