<script>
  // Host for the Badge audit: dot-with-icon, plain dot, filled with icon.
  import { Badge, Icon } from '../../src/lib/custom/index.js';

  let { mode = 'dot-icon' } = $props();
</script>

{#snippet checkIcon()}
  <Icon name="check" size={12} />
{/snippet}

{#if mode === 'dot-icon'}
  <Badge appearance="dot" variant="success" icon={checkIcon}>Healthy</Badge>
{:else if mode === 'dot'}
  <Badge appearance="dot" variant="success">Healthy</Badge>
{:else if mode === 'filled-icon'}
  <Badge variant="primary" icon={checkIcon}>Verified</Badge>
{:else if mode === 'filled'}
  <Badge variant="primary">Verified</Badge>
{/if}
