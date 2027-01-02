<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import DropdownBasic from './demos/dropdown/Basic.svelte';
  import DropdownInset from './demos/dropdown/Inset.svelte';
  import DropdownClicks from './demos/dropdown/Clicks.svelte';
  import DropdownCheckbox from './demos/dropdown/CheckboxItems.svelte';
  import DropdownNested from './demos/dropdown/NestedRadio.svelte';
  import DropdownAvatar from './demos/dropdown/Avatar.svelte';
  import DropdownLinks from './demos/dropdown/Links.svelte';
  import DropdownLongList from './demos/dropdown/LongList.svelte';
  import basicCode from './demos/dropdown/Basic.svelte?raw';
  import insetCode from './demos/dropdown/Inset.svelte?raw';
  import clicksCode from './demos/dropdown/Clicks.svelte?raw';
  import checkboxCode from './demos/dropdown/CheckboxItems.svelte?raw';
  import nestedCode from './demos/dropdown/NestedRadio.svelte?raw';
  import avatarCode from './demos/dropdown/Avatar.svelte?raw';
  import linksCode from './demos/dropdown/Links.svelte?raw';
  import longListCode from './demos/dropdown/LongList.svelte?raw';

  const barrelCode = `import { DropdownMenu } from '@dxd/kumo';`;
  const granularCode = `import { DropdownMenu } from '@dxd/kumo/components/dropdown';`;
  const usageCode = `<script>
  import { Button, DropdownMenu } from '@dxd/kumo';
<\/script>

<DropdownMenu.Root>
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
  // Portal / Positioner / Popup composed by hand (upstream documents this trio
  // under one API heading; Content is the shorthand for the same tree).
  const partsCode = `<script>
  import { DropdownMenu } from '@dxd/kumo';
<\/script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
  <DropdownMenu.Portal>
    <DropdownMenu.Positioner sideOffset={8}>
      {#snippet child({ props })}
        <DropdownMenu.Popup {...props} class="min-w-56">
          <DropdownMenu.Item>Edit</DropdownMenu.Item>
        </DropdownMenu.Popup>
      {/snippet}
    </DropdownMenu.Positioner>
  </DropdownMenu.Portal>
</DropdownMenu.Root>`;
</script>

<h1>Dropdown Menu</h1>
<p>Displays a menu to the user—such as a set of actions or functions—triggered by a button.</p>

<ComponentExample code={basicCode}>
  <DropdownBasic />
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
  <DropdownBasic />
</ComponentExample>

<h3>Inset Items</h3>
<p>Rows without icons are inset automatically when another row has an icon. Use <code>inset</code> to force alignment.</p>
<ComponentExample code={insetCode}>
  <DropdownInset />
</ComponentExample>

<h3>Handling Item Clicks</h3>
<p>Use <code>onSelect</code> for menu actions. Call <code>event.preventDefault()</code> to cancel selection and keep the menu open.</p>
<ComponentExample code={clicksCode}>
  <DropdownClicks />
</ComponentExample>

<h3>Checkbox Items</h3>
<p>Use checkbox items for independently toggleable options.</p>
<ComponentExample code={checkboxCode}>
  <DropdownCheckbox />
</ComponentExample>

<h3>Nested Menu with Radio Selection</h3>
<p>Compose submenus with radio groups for single-selection lists.</p>
<ComponentExample code={nestedCode}>
  <DropdownNested />
</ComponentExample>

<h3>Custom Trigger with Avatar</h3>
<p>The <code>render</code> snippet receives primitive trigger attributes and handlers for a custom element.</p>
<ComponentExample code={avatarCode}>
  <DropdownAvatar />
</ComponentExample>

<h3>Navigation Links</h3>
<p>Use <code>DropdownMenu.LinkItem</code> as the canonical semantic link API. The <code>href</code> prop on <code>Item</code> is deprecated compatibility only: external URLs (<code>http(s)</code> or protocol-relative) open in a new tab with <code>rel="noreferrer"</code> unless the caller supplies <code>target</code>/<code>rel</code>; internal hrefs stay native same-tab anchors until the Link component is ported.</p>
<ComponentExample code={linksCode}>
  <DropdownLinks />
</ComponentExample>

<h3>Long List</h3>
<p>Content limits itself to the available viewport height and scrolls when needed.</p>
<ComponentExample code={longListCode}>
  <DropdownLongList />
</ComponentExample>

<h2>API Reference</h2>

<h3>DropdownMenu</h3>
<p>Root component that manages the dropdown state.</p>
<PropsTable component="DropdownMenu" />

<h3>DropdownMenu.Trigger</h3>
<p>Button that opens the dropdown when clicked.</p>
<PropsTable component="DropdownMenuTrigger" />

<h3>DropdownMenu.Content</h3>
<p>The menu popup. Combines <code>Portal</code>, <code>Positioner</code> and <code>Popup</code>: positioning props such as <code>side</code>, <code>align</code>, <code>sideOffset</code> and <code>alignOffset</code> go to the Positioner, and <code>class</code> goes to the Popup.</p>
<PropsTable component="DropdownMenuContent" />

<h3>DropdownMenu.Portal, Positioner and Popup</h3>
<p>The parts <code>Content</code> is built from. Compose them directly when you need to style or configure the Positioner and Popup separately. <code>Portal</code> mounts the menu outside the trigger's DOM subtree, and <code>Popup</code> carries the menu surface styles and open/close animation.</p>
<Snippet code={partsCode} lang="svelte" />
<PropsTable component="DropdownMenuPortal" />
<PropsTable component="DropdownMenuPositioner" />
<PropsTable component="DropdownMenuPopup" />

<h3>DropdownMenu.Item</h3>
<p>Individual menu item for actions.</p>
<PropsTable component="DropdownMenuItem" />

<h3>DropdownMenu.LinkItem</h3>
<p>A menu item that navigates to a URL. Renders a semantic <code>&lt;a&gt;</code> element. Use this instead of <code>Item</code> for navigation links.</p>
<PropsTable component="DropdownMenuLinkItem" />

<h3>DropdownMenu.CheckboxItem</h3>
<p>A menu item that can be toggled on or off. Use for independent boolean options.</p>
<PropsTable component="DropdownMenuCheckboxItem" />

<h3>DropdownMenu.Sub</h3>
<p>Root component for a nested submenu. Wrap SubTrigger and SubContent inside this.</p>
<PropsTable component="DropdownMenuSub" />

<h3>DropdownMenu.SubTrigger</h3>
<p>Menu item that opens a nested submenu when hovered or clicked. Displays a caret icon automatically and stays highlighted while its submenu is open. Like <code>Item</code>, its <code>icon</code> prop accepts a Phosphor icon component or a rendered element.</p>
<PropsTable component="DropdownMenuSubTrigger" />

<h3>DropdownMenu.SubContent</h3>
<p>Container for submenu items, positioned relative to the SubTrigger. Pass <code>sideOffset</code> or <code>alignOffset</code> to override the default spacing.</p>
<PropsTable component="DropdownMenuSubContent" />

<h3>DropdownMenu.Separator</h3>
<p>A visual divider between menu items.</p>
<PropsTable component="DropdownMenuSeparator" />

<h3>DropdownMenu.RadioGroup</h3>
<p>Groups radio items for single-selection behavior. Only one item can be selected at a time.</p>
<PropsTable component="DropdownMenuRadioGroup" />

<h3>DropdownMenu.RadioItem</h3>
<p>A menu item that works like a radio button. Must be used inside a RadioGroup.</p>
<PropsTable component="DropdownMenuRadioItem" />

<h3>DropdownMenu.RadioItemIndicator</h3>
<p>Shows the selected state for a RadioItem. Displays a checkmark by default.</p>
<PropsTable component="DropdownMenuRadioItemIndicator" />
