<script>
  import { Icon, InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@dxd/kumo';

  let btnShow = $state(false);
  let btnSearch = $state('search');
</script>

<div class="flex flex-col gap-4">
  <InputGroup class="w-full max-w-3xs">
    <InputGroupInput type={btnShow ? "text" : "password"} value="password" aria-label="Password" />
    <InputGroupAddon align="end">
      <InputGroupButton shape="square" aria-label={btnShow ? "Hide password" : "Show password"} onclick={() => (btnShow = !btnShow)}>
        {#if btnShow}
          <Icon name="eye" size={16} />
        {:else}
          <Icon name="eye-slash" size={16} />
        {/if}
      </InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
  <InputGroup class="w-full max-w-3xs">
    <InputGroupAddon>
      <Icon name="magnifying-glass" size={18} />
    </InputGroupAddon>
    <InputGroupInput value={btnSearch} oninput={(e) => (btnSearch = e.target.value)} placeholder="Search" aria-label="Search" />
    <InputGroupAddon align="end" class="pr-1" style={btnSearch ? "" : "visibility: hidden;"}>
      <InputGroupButton shape="square" aria-label="Clear search" onclick={() => (btnSearch = "")}>
          <Icon name="x" size={16} />
        </InputGroupButton>
      </InputGroupAddon>
    <InputGroupButton variant="secondary">Search</InputGroupButton>
  </InputGroup>
</div>
