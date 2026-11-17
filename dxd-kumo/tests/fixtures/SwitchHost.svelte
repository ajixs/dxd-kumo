<script>
  // Host for the Switch audit: single switch states plus the three group
  // labelling shapes and the group error/description wiring.
  import { Switch } from '../../src/lib/custom/index.js';

  let {
    mode = 'single',
    label = 'Switch',
    checked = false,
    disabled = false,
    variant = undefined,
    size = undefined,
    legend = 'Notification settings',
    description = undefined,
    error = undefined,
  } = $props();

  let on = $state(checked);
</script>

{#if mode === 'single'}
  <Switch {label} bind:checked={on} {disabled} {variant} {size} />
  <p data-testid="state">{String(on)}</p>
{:else if mode === 'legend-child'}
  <Switch.Group>
    <Switch.Legend>{legend}</Switch.Legend>
    <Switch.Item label="Email notifications" />
    <Switch.Item label="SMS notifications" />
  </Switch.Group>
{:else if mode === 'legend-custom'}
  <Switch.Group>
    <Switch.Legend class="text-sm font-normal text-kumo-subtle">{legend}</Switch.Legend>
    <Switch.Item label="Email notifications" />
  </Switch.Group>
{:else if mode === 'group-error'}
  <Switch.Group {legend} {error}>
    <Switch.Item label="Email notifications" />
  </Switch.Group>
{:else if mode === 'group-description'}
  <Switch.Group {legend} {description}>
    <Switch.Item label="Email notifications" />
  </Switch.Group>
{:else if mode === 'group-both'}
  <Switch.Group {legend} {description} {error}>
    <Switch.Item label="Email notifications" />
  </Switch.Group>
{:else if mode === 'legend-prop'}
  <Switch.Group {legend}>
    <Switch.Item label="Email notifications" />
  </Switch.Group>
{/if}
