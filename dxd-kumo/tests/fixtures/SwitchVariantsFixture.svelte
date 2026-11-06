<script>
  import { Switch } from '../../src/lib/custom/switch-compound.js';

  let labelFirstOn = $state(false);
</script>

<Switch label="Label first" controlFirst={false} bind:checked={labelFirstOn} />
<Switch label="Neutral monochrome" variant="neutral" bind:checked={labelFirstOn} />
<Switch label="Small" size="sm" bind:checked={labelFirstOn} />
<Switch label="Large" size="lg" bind:checked={labelFirstOn} />
<Switch checked={false} disabled />
<Switch label="Required field" required={false} />
<Switch label="Transitioning" transitioning />
