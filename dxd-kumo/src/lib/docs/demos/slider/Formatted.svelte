<script>
  import { Slider } from '@dxd/kumo';
</script>

<div class="w-full max-w-72">
  <Slider
    label="Sampling rate"
    min={0}
    max={1}
    step={0.05}
    defaultValue={0.25}
    format={{ style: 'percent' }}
  />
</div>
