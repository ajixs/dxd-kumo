<script>
  import { Empty, Icon } from '@dxd/kumo';
</script>

{#snippet dbIcon()}
  <Icon name="database" size={48} />
{/snippet}

<Empty title="No databases" icon={dbIcon} />
