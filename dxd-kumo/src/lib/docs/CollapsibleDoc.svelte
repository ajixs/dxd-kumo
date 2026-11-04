<script>
  import Collapsible from '../custom/Collapsible.svelte';
  import CollapsibleTrigger from '../custom/CollapsibleTrigger.svelte';
  import CollapsibleContent from '../custom/CollapsibleContent.svelte';
  import CollapsibleDefaultTrigger from '../custom/CollapsibleDefaultTrigger.svelte';
  import CollapsibleDefaultPanel from '../custom/CollapsibleDefaultPanel.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  let open = $state(false);
  let active = $state(-1);

  const barrelCode = `import { Collapsible } from '@dxd/kumo';`;
  const granularCode = `import Collapsible from '@dxd/kumo/components/collapsible';`;
  const usageCode = `<Collapsible.Root>
  <Collapsible.Trigger>Show details</Collapsible.Trigger>
  <Collapsible.Panel>Content here</Collapsible.Panel>
</Collapsible.Root>`;
  const defaultCode = `<Collapsible.Root>
  <Collapsible.DefaultTrigger>Show details</Collapsible.DefaultTrigger>
  <Collapsible.DefaultPanel>
    <p>Content with default styling</p>
  </Collapsible.DefaultPanel>
</Collapsible.Root>`;
  const controlledCode = `<Collapsible.Root {open} onOpenChange={(o) => open = o}>
  <Collapsible.DefaultTrigger>
    {open ? 'Hide' : 'Show'} details
  </Collapsible.DefaultTrigger>
  <Collapsible.DefaultPanel>
    <p>Content toggled by state</p>
  </Collapsible.DefaultPanel>
</Collapsible.Root>`;
  const accordionCode = `{#each items as item, i}
  <Collapsible.Root open={active === i} onOpenChange={(o) => active = o ? i : -1}>
    <Collapsible.DefaultTrigger>{item.title}</Collapsible.DefaultTrigger>
    <Collapsible.DefaultPanel>{item.content}</Collapsible.DefaultPanel>
  </Collapsible.Root>
{/each}`;
</script>

<h1>Collapsible</h1>
<p>Composable disclosure component for showing and hiding content with smooth animations.</p>

<h2>Basic Usage</h2>
<ComponentExample code={usageCode} controlled>
  <Collapsible>
    <CollapsibleTrigger>Show details</CollapsibleTrigger>
    <CollapsibleContent>
      <p>This content is revealed when the trigger is activated.</p>
    </CollapsibleContent>
  </Collapsible>
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Examples</h2>

<h3>Basic</h3>
<ComponentExample code={usageCode} controlled>
  <Collapsible>
    <CollapsibleTrigger>Show details</CollapsibleTrigger>
    <CollapsibleContent>
      <p>Collapsible content goes here. It can contain any Svelte components or HTML.</p>
    </CollapsibleContent>
  </Collapsible>
</ComponentExample>

<h3>Default Styling</h3>
<p>Use <code>DefaultTrigger</code> and <code>DefaultPanel</code> for the classic Kumo style with caret animation and left border accent.</p>
<ComponentExample code={defaultCode} controlled>
  <Collapsible>
    <CollapsibleDefaultTrigger>Show details</CollapsibleDefaultTrigger>
    <CollapsibleDefaultPanel>
      <p>Content with default styling and left border accent.</p>
    </CollapsibleDefaultPanel>
  </Collapsible>
</ComponentExample>

<h3>Controlled</h3>
<p>Control the open state with <code>open</code> and <code>onOpenChange</code> props.</p>
<ComponentExample code={controlledCode} controlled>
  <Collapsible open={open} onOpenChange={(o) => open = o}>
    <CollapsibleDefaultTrigger>{open ? 'Hide' : 'Show'} details</CollapsibleDefaultTrigger>
    <CollapsibleDefaultPanel>
      <p>This content is controlled by the parent state.</p>
    </CollapsibleDefaultPanel>
  </Collapsible>
</ComponentExample>

<h3>Accordion Pattern</h3>
<p>Multiple collapsibles can be combined into an accordion by controlling each with a shared state index.</p>
<ComponentExample code={accordionCode} controlled>
  {#each [
    { title: 'Section 1', content: 'Content for section 1.' },
    { title: 'Section 2', content: 'Content for section 2.' },
    { title: 'Section 3', content: 'Content for section 3.' },
  ] as item, i}
    <Collapsible open={active === i} onOpenChange={(o) => active = o ? i : -1}>
      <CollapsibleDefaultTrigger>{item.title}</CollapsibleDefaultTrigger>
      <CollapsibleDefaultPanel>
        <p>{item.content}</p>
      </CollapsibleDefaultPanel>
    </Collapsible>
  {/each}
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Collapsible" />
<PropsTable component="CollapsibleTrigger" />
<PropsTable component="CollapsibleContent" />
<PropsTable component="CollapsibleDefaultTrigger" />
<PropsTable component="CollapsibleDefaultPanel" />
