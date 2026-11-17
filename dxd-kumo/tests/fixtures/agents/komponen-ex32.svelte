<script>
  import { Empty } from '@dxd/kumo';
</script>

{#snippet actions()}
  <button type="button">Retry</button>
  <button type="button">Go Back</button>
{/snippet}

<Empty title="No connection" description="Check your network." contents={actions} />
