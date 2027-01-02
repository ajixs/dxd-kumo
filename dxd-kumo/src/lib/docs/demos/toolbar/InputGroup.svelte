<script>
  import { InputGroupInput, InputGroupSuffix, Toolbar } from '@dxd/kumo';
</script>

<Toolbar class="w-full max-w-lg">
  <Toolbar.InputGroup aria-label="Worker subdomain" class="flex-1">
    <InputGroupInput placeholder="my-worker" />
    <InputGroupSuffix>.workers.dev</InputGroupSuffix>
  </Toolbar.InputGroup>
  <Toolbar.Button>Visit</Toolbar.Button>
</Toolbar>
