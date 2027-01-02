<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import CollapsibleWithDefaultStyling from './demos/collapsible/WithDefaultStyling.svelte';
  import CollapsibleBasic from './demos/collapsible/Basic.svelte';
  import CollapsibleMultipleItems from './demos/collapsible/MultipleItems.svelte';
  import CollapsibleCustomTrigger from './demos/collapsible/CustomTrigger.svelte';
  import CollapsibleKeepMounted from './demos/collapsible/KeepMounted.svelte';
  import CollapsibleFormContent from './demos/collapsible/FormContent.svelte';
  import CollapsibleAccordionPattern from './demos/collapsible/AccordionPattern.svelte';
  import defaultCode from './demos/collapsible/WithDefaultStyling.svelte?raw';
  import basicCode from './demos/collapsible/Basic.svelte?raw';
  import multipleCode from './demos/collapsible/MultipleItems.svelte?raw';
  import customTriggerCode from './demos/collapsible/CustomTrigger.svelte?raw';
  import keepMountedCode from './demos/collapsible/KeepMounted.svelte?raw';
  import formCode from './demos/collapsible/FormContent.svelte?raw';
  import accordionCode from './demos/collapsible/AccordionPattern.svelte?raw';

  const barrelCode = `import { Collapsible } from '@dxd/kumo';`;
  const granularCode = `import { Collapsible } from '@dxd/kumo/components/collapsible';`;
  const usageCode = `<script>
  import { Collapsible } from '@dxd/kumo';
<\/script>

<Collapsible.Root>
  <Collapsible.Trigger>Show details</Collapsible.Trigger>
  <Collapsible.Panel>Content here</Collapsible.Panel>
</Collapsible.Root>`;
</script>

<h1>Collapsible</h1>
<p>A composable disclosure component for showing and hiding content.</p>

<ComponentExample code={defaultCode} controlled>
  <CollapsibleWithDefaultStyling />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<p>Collapsible uses a compound component pattern for full composition control.</p>

<h3>With Default Styling</h3>
<p>Use <code>DefaultTrigger</code> and <code>DefaultPanel</code> for the classic Kumo style:</p>
<Snippet code={defaultCode} lang="svelte" />

<h3>Custom Trigger</h3>
<p>
  Use the <code>render</code> snippet on <code>Trigger</code> for full control over the trigger
  element. The snippet receives the primitive props (aria attributes and event handlers) and must
  spread them onto your own element.
</p>
<Snippet code={customTriggerCode} lang="svelte" />

<h2>Examples</h2>

<h3>Basic</h3>
<ComponentExample code={basicCode} controlled>
  <CollapsibleBasic />
</ComponentExample>

<h3>Multiple Items</h3>
<ComponentExample code={multipleCode} controlled>
  <CollapsibleMultipleItems />
</ComponentExample>

<h3>Custom Trigger</h3>
<p>Use <code>Collapsible.Trigger</code> with the <code>render</code> snippet for full control:</p>
<ComponentExample code={customTriggerCode} controlled>
  <CollapsibleCustomTrigger />
</ComponentExample>

<h3>Keep Mounted</h3>
<p>
  Use <code>keepMounted</code> on <code>DefaultPanel</code> (or <code>Panel</code>) to preserve
  internal state — such as form inputs — when the panel is collapsed:
</p>
<ComponentExample code={keepMountedCode} controlled>
  <CollapsibleKeepMounted />
</ComponentExample>

<h3>Form Content</h3>
<p>
  Use <code>DefaultPanel</code> with form controls to verify focus rings have enough room inside the
  animated panel:
</p>
<ComponentExample code={formCode} controlled>
  <CollapsibleFormContent />
</ComponentExample>

<h3>Accordion Pattern</h3>
<p>Control which item is open to create an accordion where only one item can be expanded at a time:</p>
<ComponentExample code={accordionCode} controlled>
  <CollapsibleAccordionPattern />
</ComponentExample>

<h2>Sub-components</h2>
<table>
  <thead>
    <tr><th>Component</th><th>Description</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Collapsible.Root</code></td>
      <td>Manages open state. Pass <code>open</code> and <code>onOpenChange</code> for controlled mode.</td>
    </tr>
    <tr>
      <td><code>Collapsible.Trigger</code></td>
      <td>Button that toggles visibility. Use the <code>render</code> snippet for custom elements.</td>
    </tr>
    <tr>
      <td><code>Collapsible.Panel</code></td>
      <td>Container for collapsible content.</td>
    </tr>
    <tr>
      <td><code>Collapsible.DefaultTrigger</code></td>
      <td>Pre-styled trigger with text label and animated caret icon.</td>
    </tr>
    <tr>
      <td><code>Collapsible.DefaultPanel</code></td>
      <td>Pre-styled panel with border-left accent and standard spacing.</td>
    </tr>
  </tbody>
</table>

<h2>API Reference</h2>
<h3>Collapsible.Root</h3>
<PropsTable component="Collapsible" />
<h3>Collapsible.Trigger</h3>
<PropsTable component="CollapsibleTrigger" />
<h3>Collapsible.Panel</h3>
<PropsTable component="CollapsiblePanel" />
<h3>Collapsible.DefaultTrigger</h3>
<PropsTable component="CollapsibleDefaultTrigger" />
<h3>Collapsible.DefaultPanel</h3>
<PropsTable component="CollapsibleDefaultPanel" />
