<script>
  import { Badge, Icon } from '@dxd/kumo';
</script>

{#snippet checkIcon()}
  <Icon name="check-circle" size={12} />
{/snippet}

<Badge icon={checkIcon} variant="success">Verified</Badge>
