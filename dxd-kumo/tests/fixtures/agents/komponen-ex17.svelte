<script>
  import { DropdownMenu } from '@dxd/kumo';

  let language = $state('en');
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>Language</DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Sub>
      <DropdownMenu.SubTrigger>Language</DropdownMenu.SubTrigger>
      <DropdownMenu.SubContent>
        <DropdownMenu.RadioGroup bind:value={language}>
          <DropdownMenu.RadioItem value="en">English</DropdownMenu.RadioItem>
          <DropdownMenu.RadioItem value="de">Deutsch</DropdownMenu.RadioItem>
        </DropdownMenu.RadioGroup>
      </DropdownMenu.SubContent>
    </DropdownMenu.Sub>
  </DropdownMenu.Content>
</DropdownMenu.Root>
