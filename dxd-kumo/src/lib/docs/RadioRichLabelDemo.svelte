<script>
  import { Radio, Badge } from '../custom/radio-compound.js';

  let value = $state('pro');
</script>

<Radio.Group legend="Choose a plan" appearance="card" value={value} onValueChange={(v) => (value = v)}>
  <Radio.Item description="For personal or hobby projects." value="free">
    {#snippet label()}
      <span class="flex items-center gap-2">Free<Badge variant="neutral">$0</Badge></span>
    {/snippet}
  </Radio.Item>
  <Radio.Item description="For professional websites." value="pro">
    {#snippet label()}
      <span class="flex items-center gap-2">Pro<Badge variant="primary">Popular</Badge></span>
    {/snippet}
  </Radio.Item>
</Radio.Group>
