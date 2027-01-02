<script>
  import { Checkbox } from '@dxd/kumo';
</script>

{#snippet richLabel()}
  <span>
    I agree to the <strong>Terms of Service</strong>
  </span>
{/snippet}

<Checkbox label={richLabel} />
