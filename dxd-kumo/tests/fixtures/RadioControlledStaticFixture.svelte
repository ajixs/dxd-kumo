<script>
  import { Radio } from '@dxd/kumo';

  let {
    value = 'a',
    onValueChange = undefined,
  } = $props();

  // Parent deliberately REFUSES the update: `value` is a plain prop with no
  // binding and no state — the caller never writes the requested value back.
</script>

<Radio.Group legend="Choose an option" {value} {onValueChange}>
  <Radio.Item label="Option A" value="a" />
  <Radio.Item label="Option B" value="b" />
</Radio.Group>
