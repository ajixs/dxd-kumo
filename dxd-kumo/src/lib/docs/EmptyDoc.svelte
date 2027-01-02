<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import EmptyIntro from './demos/empty/Intro.svelte';
  import EmptyBasic from './demos/empty/Basic.svelte';
  import EmptySizes from './demos/empty/Sizes.svelte';
  import EmptyWithCommandLine from './demos/empty/WithCommandLine.svelte';
  import EmptyWithActions from './demos/empty/WithActions.svelte';
  import EmptyMinimal from './demos/empty/Minimal.svelte';
  import introCode from './demos/empty/Intro.svelte?raw';
  import basicCode from './demos/empty/Basic.svelte?raw';
  import sizesCode from './demos/empty/Sizes.svelte?raw';
  import withCommandCode from './demos/empty/WithCommandLine.svelte?raw';
  import withActionsCode from './demos/empty/WithActions.svelte?raw';
  import minimalCode from './demos/empty/Minimal.svelte?raw';

  const barrelCode = `import { Empty } from '@dxd/kumo';`;
  const usageCode = `<script>
  import { Empty, Icon } from '@dxd/kumo';
<\/script>

{#snippet packageIcon()}
  <Icon name="package" size={48} />
{/snippet}

<Empty
  icon={packageIcon}
  title="No packages found"
  description="Get started by installing your first package."
  commandLine="npm install @kumo/ui"
/>`;
</script>

<h1>Empty</h1>
<p>A component to display when there's no content or data to show, with optional command line and actions.</p>

<ComponentExample code={introCode}>
  <EmptyIntro />
</ComponentExample>

<h2>Installation</h2>
<Snippet code={barrelCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Basic</h3>
<ComponentExample code={basicCode}>
  <EmptyBasic />
</ComponentExample>

<h2>Sizes</h2>
<p>Empty states come in three sizes to fit different container contexts.</p>
<ComponentExample code={sizesCode}>
  <EmptySizes />
</ComponentExample>

<h2>With Command Line</h2>
<p>Include a copyable command to help users get started.</p>
<ComponentExample code={withCommandCode}>
  <EmptyWithCommandLine />
</ComponentExample>

<h2>With Actions</h2>
<p>Add custom action buttons using the contents prop.</p>
<ComponentExample code={withActionsCode}>
  <EmptyWithActions />
</ComponentExample>

<h2>Minimal</h2>
<p>At minimum, only a title is required.</p>
<ComponentExample code={minimalCode}>
  <EmptyMinimal />
</ComponentExample>

<h2 id="empty-api">API Reference</h2>
<PropsTable component="Empty" />
