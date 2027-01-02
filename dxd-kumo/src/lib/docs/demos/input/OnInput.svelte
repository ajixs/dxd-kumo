<script>
  import { Input } from "@dxd/kumo";
  let controlledValue = $state("");
</script>

<Input
  label="With oninput"
  placeholder="Type something..."
  description={controlledValue ? `Value: ${controlledValue}` : "Uses e.target.value"}
  value={controlledValue}
  oninput={(e) => (controlledValue = e.target.value)}
/>
