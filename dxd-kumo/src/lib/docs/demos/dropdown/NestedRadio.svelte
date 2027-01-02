<script>
  import { Button, DropdownMenu, Icon } from '@dxd/kumo';

  let language = $state('en');
  let timezone = $state('America/Los_Angeles');

  const languages = [
    ['de', 'Deutsch'], ['en', 'English'], ['es', 'Español'], ['fr', 'Français'],
    ['it', 'Italiano'], ['pt', 'Português'], ['ko', '한국어'], ['ja', '日本語'],
  ];
  const timezones = [
    ['America/Los_Angeles', 'Pacific Time (PT)'],
    ['America/New_York', 'Eastern Time (ET)'],
    ['Europe/London', 'Greenwich Mean Time (GMT)'],
    ['Asia/Tokyo', 'Japan Standard Time (JST)'],
  ];
</script>

{#snippet userIcon()}<Icon name="user" size={16} />{/snippet}

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet render(props)}<Button {...props} icon={userIcon}>Account</Button>{/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item icon="user">Profile</DropdownMenu.Item>
    <DropdownMenu.Item icon="gear">Billing</DropdownMenu.Item>
    <DropdownMenu.Sub>
      <DropdownMenu.SubTrigger icon="globe">Language</DropdownMenu.SubTrigger>
      <DropdownMenu.SubContent>
        <DropdownMenu.RadioGroup bind:value={language}>
          {#each languages as lang (lang[0])}
            <DropdownMenu.RadioItem value={lang[0]}>{lang[1]}</DropdownMenu.RadioItem>
          {/each}
        </DropdownMenu.RadioGroup>
      </DropdownMenu.SubContent>
    </DropdownMenu.Sub>
    <DropdownMenu.Sub>
      <DropdownMenu.SubTrigger icon="clock">Set Timezone</DropdownMenu.SubTrigger>
      <DropdownMenu.SubContent>
        <DropdownMenu.RadioGroup bind:value={timezone}>
          {#each timezones as timezoneItem (timezoneItem[0])}
            <DropdownMenu.RadioItem value={timezoneItem[0]}>{timezoneItem[1]}</DropdownMenu.RadioItem>
          {/each}
        </DropdownMenu.RadioGroup>
      </DropdownMenu.SubContent>
    </DropdownMenu.Sub>
    <DropdownMenu.Separator />
    <DropdownMenu.Item icon="trash" variant="danger">Log out</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
