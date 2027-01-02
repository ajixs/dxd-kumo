<script>
  import { InputArea } from '@dxd/kumo';

  let notes = $state('');
</script>

<div class="w-full max-w-xs">
  <InputArea
    label="Notes"
    placeholder="Enter a description..."
    description={notes ? `${notes.length} characters` : 'Provide details about your project'}
    bind:value={notes}
  />
</div>
