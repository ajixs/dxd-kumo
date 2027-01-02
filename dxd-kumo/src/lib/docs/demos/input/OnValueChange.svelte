<script>
  import { Input } from "@dxd/kumo";
  let controlledValue = $state("");
</script>

<Input
  label="With onValueChange"
  placeholder="Type something..."
  description={controlledValue ? `Value: ${controlledValue}` : "Receives the value directly"}
  value={controlledValue}
  onValueChange={(v) => (controlledValue = v)}
/>
