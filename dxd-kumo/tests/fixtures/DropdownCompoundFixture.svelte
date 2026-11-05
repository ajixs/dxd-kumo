<script>
  import { DropdownMenu, Button, Icon } from '@dxd/kumo';

  let open = $state(false);
  let checked = $state(false);
  let radio = $state('en');
  let selection = $state('none');
  let cancelled = $state(0);

  function cancelSelection(event) {
    cancelled += 1;
    event.preventDefault();
  }
</script>

<p data-testid="selection">{selection}</p>
<p data-testid="cancelled">{cancelled}</p>
<p data-testid="checked">{String(checked)}</p>
<p data-testid="radio">{radio}</p>

<DropdownMenu.Root bind:open>
  <DropdownMenu.Trigger>
    {#snippet render(props)}
      <Button {...props} data-testid="dropdown-trigger">Actions</Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content forceMount data-testid="dropdown-content" class="caller-content">
    <DropdownMenu.Group>
      <DropdownMenu.Label>Actions</DropdownMenu.Label>
      <DropdownMenu.Item icon="copy" onSelect={() => (selection = 'copy')} class="caller-item">
        Copy
      </DropdownMenu.Item>
      <DropdownMenu.Item onSelect={cancelSelection} closeOnSelect={false}>Cancelled</DropdownMenu.Item>
      <DropdownMenu.Item disabled onSelect={() => (selection = 'disabled')}>Disabled</DropdownMenu.Item>
      <DropdownMenu.Item variant="danger" inset onSelect={() => (selection = 'delete')}>
        Delete
      </DropdownMenu.Item>
      <DropdownMenu.LinkItem href="/settings" data-testid="settings-link">Settings</DropdownMenu.LinkItem>
      <DropdownMenu.Item href="/legacy" data-testid="legacy-link">Legacy link</DropdownMenu.Item>
      <DropdownMenu.CheckboxItem bind:checked closeOnSelect={false}>Show sidebar</DropdownMenu.CheckboxItem>
      <DropdownMenu.Separator />
      <DropdownMenu.RadioGroup bind:value={radio}>
        <DropdownMenu.RadioItem value="en" closeOnSelect={false}>English</DropdownMenu.RadioItem>
        <DropdownMenu.RadioItem value="fr" closeOnSelect={false}>Français</DropdownMenu.RadioItem>
      </DropdownMenu.RadioGroup>
      <DropdownMenu.Sub open>
        <DropdownMenu.SubTrigger icon="globe">Language</DropdownMenu.SubTrigger>
        <DropdownMenu.SubContent forceMount>
          <DropdownMenu.Item onSelect={() => (selection = 'nested')}>Nested action</DropdownMenu.Item>
        </DropdownMenu.SubContent>
      </DropdownMenu.Sub>
    </DropdownMenu.Group>
  </DropdownMenu.Content>
</DropdownMenu.Root>
