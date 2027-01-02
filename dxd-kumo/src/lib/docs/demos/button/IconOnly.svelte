<script>
  import { Button, Icon } from '@dxd/kumo';
</script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

<div class="flex flex-wrap items-center gap-3">
  <Button variant="secondary" shape="square" icon={plusIcon} aria-label="Add item" />
  <Button variant="secondary" shape="circle" icon={plusIcon} aria-label="Add item" />
</div>
