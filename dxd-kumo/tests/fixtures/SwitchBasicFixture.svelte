<script>
  import { Switch } from '../../src/lib/custom/switch-compound.js';

  let { onCheckedChange } = $props();
  let checked = $state(false);
</script>

<Switch label="Enable notifications" bind:checked {onCheckedChange} />
