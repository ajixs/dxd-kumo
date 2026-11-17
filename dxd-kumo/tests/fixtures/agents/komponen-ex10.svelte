<script>
  import { Button, Icon } from '@dxd/kumo';
</script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

<Button variant="primary">Save</Button>
<Button variant="secondary" icon={plusIcon}>Create Worker</Button>
<Button variant="secondary" shape="square" icon={plusIcon} aria-label="Add item" />
