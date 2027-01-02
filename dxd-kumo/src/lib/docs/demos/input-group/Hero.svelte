<script>
  import { Icon, InputGroup, InputGroupAddon, InputGroupInput, InputGroupSuffix, Loader } from '@dxd/kumo';

  let value = $state('kumo');
  let status = $state('success');
  let timer = null;

  function onInput(e) {
    value = e.target.value;
    clearTimeout(timer);
    if (value.length > 0) {
      status = 'loading';
      timer = setTimeout(() => (status = 'success'), 1500);
    } else {
      status = 'idle';
    }
  }
</script>

<InputGroup>
  <InputGroupInput maxlength={20} value={value} oninput={onInput} aria-label="Subdomain" />
  <InputGroupSuffix>.workers.dev</InputGroupSuffix>
  {#if status !== "idle"}
    <InputGroupAddon align="end">
      {#if status === "loading"}
        <Loader size="sm" />
      {:else}
        <Icon name="check-circle" size={18} class="text-kumo-success" />
      {/if}
    </InputGroupAddon>
  {/if}
</InputGroup>
