<script>
  import { DropdownMenu, Button, Icon } from '@dxd/kumo';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  let showSidebar = $state(true);
  let showLineNumbers = $state(false);
  let wordWrap = $state(true);
  let language = $state('en');
  let timezone = $state('America/Los_Angeles');
  let lastAction = $state('None');

  const barrelCode = `import { DropdownMenu } from '@dxd/kumo';`;
  const granularCode = `import { DropdownMenu } from '@dxd/kumo/components/dropdown';`;
  const usageCode = `<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet render(props)}
      <Button {...props}>Menu</Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item onSelect={() => console.log('edit')}>Edit</DropdownMenu.Item>
    <DropdownMenu.Item onSelect={() => console.log('duplicate')}>Duplicate</DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.Item variant="danger" onSelect={() => console.log('delete')}>
      Delete
    </DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>`;
  const basicCode = `<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet render(props)}<Button {...props} icon="plus">Add</Button>{/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item>Worker</DropdownMenu.Item>
    <DropdownMenu.Item>Pages</DropdownMenu.Item>
    <DropdownMenu.Item>KV Namespace</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>`;
  const insetCode = `<DropdownMenu.Root>
  <DropdownMenu.Trigger>Edit</DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item icon="pencil">Rename</DropdownMenu.Item>
    <DropdownMenu.Item icon="copy">Duplicate</DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.Item>Move to folder</DropdownMenu.Item>
    <DropdownMenu.Item variant="danger" icon="trash">Delete</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>`;
  const clicksCode = `<DropdownMenu.Item onSelect={() => lastAction = 'Duplicated'}>
  Duplicate
</DropdownMenu.Item>`;
  const checkboxCode = `<DropdownMenu.CheckboxItem bind:checked={showSidebar} closeOnSelect={false}>
  Show sidebar
</DropdownMenu.CheckboxItem>`;
  const nestedCode = `<DropdownMenu.Sub>
  <DropdownMenu.SubTrigger icon="globe">Language</DropdownMenu.SubTrigger>
  <DropdownMenu.SubContent>
    <DropdownMenu.RadioGroup bind:value={language}>
      <DropdownMenu.RadioItem value="en">English</DropdownMenu.RadioItem>
      <DropdownMenu.RadioItem value="fr">Français</DropdownMenu.RadioItem>
    </DropdownMenu.RadioGroup>
  </DropdownMenu.SubContent>
</DropdownMenu.Sub>`;
  const avatarCode = `<DropdownMenu.Trigger>
  {#snippet render(props)}
    <button {...props} class="rounded-full" aria-label="Open account menu">MR</button>
  {/snippet}
</DropdownMenu.Trigger>`;
  const linksCode = `<DropdownMenu.LinkItem href="/settings" icon="gear">Settings</DropdownMenu.LinkItem>
<DropdownMenu.LinkItem href="https://developers.cloudflare.com" target="_blank">
  Developer Docs
</DropdownMenu.LinkItem>`;
  const longListCode = `{#each Array.from({ length: 30 }, (_, i) => \`Option \${i + 1}\`) as item}
  <DropdownMenu.Item>{item}</DropdownMenu.Item>
{/each}`;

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
  const longItems = Array.from({ length: 30 }, (_, i) => `Option ${i + 1}`);
</script>

<h1>Dropdown Menu</h1>
<p>Displays a menu to the user—such as a set of actions or functions—triggered by a button.</p>

<ComponentExample code={basicCode}>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render(props)}<Button {...props} icon="plus">Add</Button>{/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item>Worker</DropdownMenu.Item>
      <DropdownMenu.Item>Pages</DropdownMenu.Item>
      <DropdownMenu.Item>KV Namespace</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>
<h3>Basic Dropdown</h3>
<ComponentExample code={basicCode}>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render(props)}<Button {...props} icon="plus">Add</Button>{/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item>Worker</DropdownMenu.Item>
      <DropdownMenu.Item>Pages</DropdownMenu.Item>
      <DropdownMenu.Item>KV Namespace</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</ComponentExample>

<h3>Inset Items</h3>
<p>Rows without icons are inset automatically when another row has an icon. Use <code>inset</code> to force alignment.</p>
<ComponentExample code={insetCode}>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render(props)}<Button {...props}>Edit</Button>{/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item icon="pencil">Rename</DropdownMenu.Item>
      <DropdownMenu.Item icon="copy">Duplicate</DropdownMenu.Item>
      <DropdownMenu.Separator />
      <DropdownMenu.Item>Move to folder</DropdownMenu.Item>
      <DropdownMenu.Item>Add to favorites</DropdownMenu.Item>
      <DropdownMenu.Separator />
      <DropdownMenu.Item icon="trash" variant="danger">Delete</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</ComponentExample>

<h3>Handling Item Clicks</h3>
<p>Use <code>onSelect</code> for menu actions. Call <code>event.preventDefault()</code> to cancel selection and keep the menu open.</p>
<ComponentExample code={clicksCode}>
  <div class="flex flex-col items-start gap-2">
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet render(props)}<Button {...props}>Actions</Button>{/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item icon="copy" onSelect={() => (lastAction = 'Duplicated')}>Duplicate</DropdownMenu.Item>
        <DropdownMenu.Item icon="pencil" onSelect={() => (lastAction = 'Renamed')}>Rename</DropdownMenu.Item>
        <DropdownMenu.Item icon="trash" variant="danger" onSelect={() => (lastAction = 'Deleted')}>Delete</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
    <p class="text-sm text-kumo-subtle">Last action: <span class="text-kumo-default">{lastAction}</span></p>
  </div>
</ComponentExample>

<h3>Checkbox Items</h3>
<p>Use checkbox items for independently toggleable options.</p>
<ComponentExample code={checkboxCode}>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render(props)}<Button {...props}>View Options</Button>{/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Group>
        <DropdownMenu.Label>Display</DropdownMenu.Label>
        <DropdownMenu.CheckboxItem bind:checked={showSidebar} closeOnSelect={false}>Show sidebar</DropdownMenu.CheckboxItem>
        <DropdownMenu.CheckboxItem bind:checked={showLineNumbers} closeOnSelect={false}>Show line numbers</DropdownMenu.CheckboxItem>
        <DropdownMenu.CheckboxItem bind:checked={wordWrap} closeOnSelect={false}>Word wrap</DropdownMenu.CheckboxItem>
      </DropdownMenu.Group>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</ComponentExample>

<h3>Nested Menu with Radio Selection</h3>
<p>Compose submenus with radio groups for single-selection lists.</p>
<ComponentExample code={nestedCode}>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render(props)}<Button {...props} icon="user">Account</Button>{/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item icon="user">Profile</DropdownMenu.Item>
      <DropdownMenu.Item icon="gear">Billing</DropdownMenu.Item>
      <DropdownMenu.Sub>
        <DropdownMenu.SubTrigger icon="globe">Language</DropdownMenu.SubTrigger>
        <DropdownMenu.SubContent>
          <DropdownMenu.RadioGroup bind:value={language}>
            {#each languages as lang (lang[0])}
              <DropdownMenu.RadioItem value={lang[0]} closeOnSelect={false}>{lang[1]}</DropdownMenu.RadioItem>
            {/each}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.SubContent>
      </DropdownMenu.Sub>
      <DropdownMenu.Sub>
        <DropdownMenu.SubTrigger icon="clock">Set Timezone</DropdownMenu.SubTrigger>
        <DropdownMenu.SubContent>
          <DropdownMenu.RadioGroup bind:value={timezone}>
            {#each timezones as timezoneItem (timezoneItem[0])}
              <DropdownMenu.RadioItem value={timezoneItem[0]} closeOnSelect={false}>{timezoneItem[1]}</DropdownMenu.RadioItem>
            {/each}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.SubContent>
      </DropdownMenu.Sub>
      <DropdownMenu.Separator />
      <DropdownMenu.Item icon="trash" variant="danger">Log out</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</ComponentExample>

<h3>Custom Trigger with Avatar</h3>
<p>The <code>render</code> snippet receives primitive trigger attributes and handlers for a custom element.</p>
<ComponentExample code={avatarCode}>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render(props)}
        <button {...props} type="button" class="flex h-8 w-8 items-center justify-center rounded-full bg-kumo-brand text-sm font-medium text-white" aria-label="Open account menu">MR</button>
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item icon="user">Profile</DropdownMenu.Item>
      <DropdownMenu.Item icon="gear">Settings</DropdownMenu.Item>
      <DropdownMenu.Separator />
      <DropdownMenu.Item icon="trash" variant="danger">Log out</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</ComponentExample>

<h3>Navigation Links</h3>
<p>Use <code>DropdownMenu.LinkItem</code> as the canonical semantic link API. The <code>href</code> prop on <code>Item</code> is deprecated compatibility only: external URLs (<code>http(s)</code> or protocol-relative) open in a new tab with <code>rel="noreferrer"</code> unless the caller supplies <code>target</code>/<code>rel</code>; internal hrefs stay native same-tab anchors until the Link component is ported.</p>
<ComponentExample code={linksCode}>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render(props)}<Button {...props}>Resources</Button>{/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.LinkItem href="/settings" icon="gear">Settings</DropdownMenu.LinkItem>
      <DropdownMenu.LinkItem href="/docs" icon="book-open">Documentation</DropdownMenu.LinkItem>
      <DropdownMenu.Separator />
      <DropdownMenu.LinkItem href="https://developers.cloudflare.com" target="_blank" rel="noreferrer">Developer Docs</DropdownMenu.LinkItem>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</ComponentExample>

<h3>Long List</h3>
<p>Content limits itself to the available viewport height and scrolls when needed.</p>
<ComponentExample code={longListCode}>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render(props)}<Button {...props}>Open long list</Button>{/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      {#each longItems as item (item)}<DropdownMenu.Item>{item}</DropdownMenu.Item>{/each}
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</ComponentExample>

<h2>API Reference</h2>
<h3>DropdownMenu.Root</h3><PropsTable component="DropdownMenu" />
<h3>DropdownMenu.Trigger</h3><PropsTable component="DropdownMenuTrigger" />
<h3>DropdownMenu.Content</h3><PropsTable component="DropdownMenuContent" />
<h3>DropdownMenu.Item</h3><PropsTable component="DropdownMenuItem" />
<h3>DropdownMenu.LinkItem</h3><PropsTable component="DropdownMenuLinkItem" />
<h3>DropdownMenu.CheckboxItem</h3><PropsTable component="DropdownMenuCheckboxItem" />
<h3>DropdownMenu.Sub</h3><PropsTable component="DropdownMenuSub" />
<h3>DropdownMenu.SubTrigger</h3><PropsTable component="DropdownMenuSubTrigger" />
<h3>DropdownMenu.SubContent</h3><PropsTable component="DropdownMenuSubContent" />
<h3>DropdownMenu.Separator</h3><PropsTable component="DropdownMenuSeparator" />
<h3>DropdownMenu.Group</h3><PropsTable component="DropdownMenuGroup" />
<h3>DropdownMenu.Label</h3><PropsTable component="DropdownMenuLabel" />
<h3>DropdownMenu.RadioGroup</h3><PropsTable component="DropdownMenuRadioGroup" />
<h3>DropdownMenu.RadioItem</h3><PropsTable component="DropdownMenuRadioItem" />
<h3>DropdownMenu.RadioItemIndicator</h3><PropsTable component="DropdownMenuRadioItemIndicator" />
<h3>DropdownMenu.Shortcut</h3><PropsTable component="DropdownMenuShortcut" />
<h3>DropdownMenu.Portal</h3><PropsTable component="DropdownMenuPortal" />
<h3>DropdownMenu.Positioner</h3><PropsTable component="DropdownMenuPositioner" />
<h3>DropdownMenu.Popup</h3><PropsTable component="DropdownMenuPopup" />
