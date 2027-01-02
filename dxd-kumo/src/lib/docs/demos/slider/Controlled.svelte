<script>
  import { Slider } from '@dxd/kumo';

  let controlledValue = $state(50);
  let controlledOnChange = (v) => {
    controlledValue = typeof v === 'number' ? v : v[0];
  };
</script>

<div class="w-full max-w-72">
  <Slider
    label="Brightness"
    min={0}
    max={100}
    value={controlledValue}
    onValueChange={controlledOnChange}
  />
  <p class="mt-2 text-sm text-kumo-subtle">Brightness: {controlledValue}%</p>
</div>
