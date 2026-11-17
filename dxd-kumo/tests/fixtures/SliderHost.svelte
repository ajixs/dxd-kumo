<script>
  // Host for the Slider audit: naming, formatting, step bounds and controlled
  // mode, without pulling in any docs demo.
  import Slider from '../../src/lib/custom/Slider.svelte';

  let {
    label = undefined,
    ariaLabel = undefined,
    min = 0,
    max = 100,
    step = 1,
    defaultValue = 40,
    disabled = false,
    format = undefined,
    controlled = false,
  } = $props();

  let current = $state(controlled ? Number(defaultValue) : undefined);
  let reported = $state(null);

  const value = controlled ? defaultValue : defaultValue;
</script>

{#if controlled}
  <Slider
    {label}
    aria-label={ariaLabel}
    {min}
    {max}
    {step}
    value={value}
    onValueChange={(v) => {
      reported = Array.isArray(v) ? v.join(',') : v;
    }}
    {disabled}
    {format}
  />
  <p data-testid="reported">{reported === null ? 'none' : String(reported)}</p>
{:else}
  <Slider {label} aria-label={ariaLabel} {min} {max} {step} {defaultValue} {disabled} {format} />
{/if}
