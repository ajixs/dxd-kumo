<script>
  // Minimal host for the DropdownMenu audit.
  import { DropdownMenu } from '../../src/lib/custom/index.js';

  let { onItemClick = () => {}, onCheckedChange = () => {}, onRadioChange = () => {} } = $props();

  let showSidebar = $state(true);
  let language = $state('en');
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item onclick={() => onItemClick('Edit')}>Edit</DropdownMenu.Item>
    <DropdownMenu.Item onclick={() => onItemClick('Duplicate')}>Duplicate</DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.CheckboxItem
      bind:checked={showSidebar}
      onCheckedChange={(v) => onCheckedChange(v)}
    >
      Show sidebar
    </DropdownMenu.CheckboxItem>
    <DropdownMenu.Separator />
    <DropdownMenu.Sub>
      <DropdownMenu.SubTrigger>Language</DropdownMenu.SubTrigger>
      <DropdownMenu.SubContent>
        <DropdownMenu.RadioGroup bind:value={language} onValueChange={(v) => onRadioChange(v)}>
          <DropdownMenu.RadioItem value="en">English</DropdownMenu.RadioItem>
          <DropdownMenu.RadioItem value="de">Deutsch</DropdownMenu.RadioItem>
        </DropdownMenu.RadioGroup>
      </DropdownMenu.SubContent>
    </DropdownMenu.Sub>
    <DropdownMenu.Separator />
    <DropdownMenu.LinkItem href="/settings">Settings</DropdownMenu.LinkItem>
  </DropdownMenu.Content>
</DropdownMenu.Root>
