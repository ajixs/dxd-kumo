<script>
  import { Checkbox } from '@dxd/kumo';

  let indeterminate = $state(true);
</script>

<Checkbox label="Select all" bind:indeterminate={indeterminate} />
