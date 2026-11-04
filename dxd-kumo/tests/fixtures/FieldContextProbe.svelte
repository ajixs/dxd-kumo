<script>
  import { getContext } from 'svelte';

  const field = getContext('field');
</script>

<span
  data-testid="field-context"
  data-field-id={field?.id}
  data-description-id={field?.descriptionId}
  data-error-id={field?.errorId}
  data-describedby={field?.describedBy}
></span>
