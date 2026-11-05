<script>
  import { DropdownMenu } from '@dxd/kumo';

  let radio = $state('one');
  let selection = $state('none');
</script>

<p data-testid="radio">{radio}</p>
<p data-testid="selection">{selection}</p>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>Compound parts</DropdownMenu.Trigger>
  <DropdownMenu.Portal>
    <DropdownMenu.Positioner sideOffset={8} forceMount data-testid="positioner">
      {#snippet child({ props })}
        <DropdownMenu.Popup {...props} data-testid="popup">
          <DropdownMenu.Item onSelect={() => (selection = 'copy')}>
            Copy <DropdownMenu.Shortcut>⌘C</DropdownMenu.Shortcut>
          </DropdownMenu.Item>
          <DropdownMenu.RadioGroup bind:value={radio}>
            <DropdownMenu.RadioItem value="one" closeOnSelect={false}>One</DropdownMenu.RadioItem>
            <DropdownMenu.RadioItem value="two" closeOnSelect={false}>Two</DropdownMenu.RadioItem>
          </DropdownMenu.RadioGroup>
          <DropdownMenu.Item href="https://example.com" data-testid="legacy-external">Legacy external</DropdownMenu.Item>
          <DropdownMenu.Item href="//example.com/path" data-testid="legacy-protocol">Legacy protocol</DropdownMenu.Item>
          <DropdownMenu.Item href="https://example.com" target="_self" rel="opener" data-testid="legacy-override">Legacy override</DropdownMenu.Item>
          <DropdownMenu.Item href="/legacy" data-testid="legacy-internal">Legacy internal</DropdownMenu.Item>
        </DropdownMenu.Popup>
      {/snippet}
    </DropdownMenu.Positioner>
  </DropdownMenu.Portal>
</DropdownMenu.Root>
