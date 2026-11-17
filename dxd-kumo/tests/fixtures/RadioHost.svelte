<script>
  // Host for the Radio audit: legend shapes, error/description wiring, typed
  // values and the four appearances, without pulling in any docs demo.
  import { Radio } from '../../src/lib/custom/index.js';

  let {
    mode = 'legend-prop',
    legend = 'Preferences',
    description = undefined,
    error = undefined,
    orientation = 'vertical',
    appearance = 'default',
    controlPosition = undefined,
    disabled = false,
    typed = false,
  } = $props();

  let groupValue = $state(typed ? 10 : 'email');
  let lastReported = $state(null);
</script>

{#if typed}
  <Radio.Group
    {legend}
    value={groupValue}
    onValueChange={(v) => {
      groupValue = v;
      lastReported = v;
    }}
  >
    <Radio.Item label="10" value={10} />
    <Radio.Item label="25" value={25} />
    <Radio.Item label="50" value={50} />
  </Radio.Group>
  <p data-testid="reported">{lastReported === null ? 'none' : `${typeof lastReported}:${lastReported}`}</p>
{:else if mode === 'legend-child'}
  <Radio.Group value={groupValue} onValueChange={(v) => (groupValue = v)}>
    <Radio.Legend class="sr-only">{legend}</Radio.Legend>
    <Radio.Item label="Email" value="email" />
    <Radio.Item label="SMS" value="sms" />
  </Radio.Group>
{:else if mode === 'legend-custom'}
  <Radio.Group value={groupValue} onValueChange={(v) => (groupValue = v)}>
    <Radio.Legend class="text-sm font-normal text-kumo-subtle">{legend}</Radio.Legend>
    <Radio.Item label="Email" value="email" />
    <Radio.Item label="SMS" value="sms" />
  </Radio.Group>
{:else}
  <Radio.Group
    {legend}
    {description}
    {error}
    {orientation}
    {appearance}
    {controlPosition}
    {disabled}
    value={groupValue}
    onValueChange={(v) => (groupValue = v)}
  >
    <Radio.Item label="Email" value="email" />
    <Radio.Item label="SMS" value="sms" />
  </Radio.Group>
{/if}
