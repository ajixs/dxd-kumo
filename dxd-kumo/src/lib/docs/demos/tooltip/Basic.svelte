<script>
  import { Button, Icon, Tooltip, TooltipProvider } from '@dxd/kumo';
</script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

{#snippet child({ props })}
  <Button {...props} shape="square" icon={plusIcon} aria-label="Add new item" />
{/snippet}

<TooltipProvider>
  <Tooltip content="Add new item" {child} />
</TooltipProvider>
