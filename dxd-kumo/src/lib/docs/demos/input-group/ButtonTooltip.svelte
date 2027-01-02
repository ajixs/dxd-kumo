<script>
  import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@dxd/kumo';
</script>

<InputGroup>
  <InputGroupInput placeholder="my-worker" aria-label="Worker name" />
  <InputGroupAddon align="end">
    <InputGroupButton tooltip="Query language help" aria-label="Query language help">?</InputGroupButton>
  </InputGroupAddon>
</InputGroup>
