<script>
  import { Button, Icon } from '@dxd/kumo';
</script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

<div class="flex flex-wrap items-center gap-3">
  <Button variant="secondary" title="Create a new Worker">Create Worker</Button>
  <Button
    variant="secondary"
    shape="square"
    icon={plusIcon}
    aria-label="Add item"
    title="Add item"
  />
  <Button variant="secondary" title="You need edit access to create a Worker" disabled>
    Create Worker
  </Button>
</div>
