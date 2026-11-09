<script>
  import Empty from '../custom/Empty.svelte';
  import Icon from '../custom/Icon.svelte';
  import Button from '../custom/Button.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const introCode = `<Empty
  icon={<PackageIcon size={48} />}
  title="No packages found"
  description="Get started by installing your first package."
  commandLine="npm install @cloudflare/kumo"
/>`;
  const barrelCode = `import { Empty } from '@dxd/kumo';`;
  const granularCode = `import Empty from '@dxd/kumo/components/empty';`;
  const usageCode = `<Empty
  icon={packageIcon}
  title="No packages found"
  description="Get started by installing your first package."
  commandLine="npm install @kumo/ui"
/>`;
  const basicCode = `<Empty
  title="No results found"
  description="Try adjusting your search or filter to find what you're looking for."
/>`;
  const sizesCode = `<Empty size="sm" icon={databaseIconSm} title="No data available" description="There is no data to display." />
<Empty size="base" icon={databaseIcon} title="No data available" description="There is no data to display." />
<Empty size="lg" icon={databaseIconLg} title="No data available" description="There is no data to display." />`;
  const withCommandCode = `<Empty
  icon={folderOpenIcon}
  title="No projects found"
  description="Get started by creating your first project using the command below."
  commandLine="npm create kumo-project"
/>`;
  const withActionsCode = `<Empty
  icon={cloudSlashIcon}
  title="No connection"
  description="Unable to connect to the server. Please check your connection and try again."
  contents={actions}
/>`;
  const minimalCode = `<Empty title="Nothing here" />`;
</script>

{#snippet packageIcon()}
  <Icon name="package" size={48} />
{/snippet}

{#snippet databaseIconSm()}
  <Icon name="package" size={32} class="text-kumo-inactive" />
{/snippet}

{#snippet databaseIcon()}
  <Icon name="package" size={48} class="text-kumo-inactive" />
{/snippet}

{#snippet databaseIconLg()}
  <Icon name="package" size={64} class="text-kumo-inactive" />
{/snippet}

{#snippet folderOpenIcon()}
  <Icon name="folder" size={48} class="text-kumo-inactive" />
{/snippet}

{#snippet cloudSlashIcon()}
  <Icon name="cloud" size={48} class="text-kumo-inactive" />
{/snippet}

{#snippet emptyContents()}
  <div class="flex items-center gap-2">
    <Button icon={codeIcon}>See examples</Button>
    <Button icon={globeIcon} variant="primary">View documentation</Button>
  </div>
{/snippet}

{#snippet codeIcon()}
  <Icon name="code" size={16} />
{/snippet}

{#snippet globeIcon()}
  <Icon name="globe" size={16} />
{/snippet}

{#snippet actionsContents()}
  <div class="flex gap-2">
    <Button variant="primary">Retry</Button>
    <Button variant="secondary">Go Back</Button>
  </div>
{/snippet}

<h1>Empty</h1>
<p>A component to display when there's no content or data to show, with optional command line and actions.</p>

<ComponentExample code={introCode}>
  <Empty
    icon={packageIcon}
    title="No packages found"
    description="Get started by installing your first package."
    commandLine="npm install @cloudflare/kumo"
    contents={emptyContents}
  />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Basic</h3>
<ComponentExample code={basicCode}>
  <Empty
    title="No results found"
    description="Try adjusting your search or filter to find what you're looking for."
  />
</ComponentExample>

<h2>Sizes</h2>
<p>Empty states come in three sizes to fit different container contexts.</p>
<ComponentExample code={sizesCode}>
  <div class="flex flex-col gap-8">
    <div>
      <p class="mb-2 text-sm text-kumo-subtle">Small</p>
      <Empty
        size="sm"
        icon={databaseIconSm}
        title="No data available"
        description="There is no data to display."
      />
    </div>
    <div>
      <p class="mb-2 text-sm text-kumo-subtle">Base</p>
      <Empty
        size="base"
        icon={databaseIcon}
        title="No data available"
        description="There is no data to display."
      />
    </div>
    <div>
      <p class="mb-2 text-sm text-kumo-subtle">Large</p>
      <Empty
        size="lg"
        icon={databaseIconLg}
        title="No data available"
        description="There is no data to display."
      />
    </div>
  </div>
</ComponentExample>

<h2>With Command Line</h2>
<p>Include a copyable command to help users get started.</p>
<ComponentExample code={withCommandCode}>
  <Empty
    icon={folderOpenIcon}
    title="No projects found"
    description="Get started by creating your first project using the command below."
    commandLine="npm create kumo-project"
  />
</ComponentExample>

<h2>With Actions</h2>
<p>Add custom action buttons using the contents prop.</p>
<ComponentExample code={withActionsCode}>
  <Empty
    icon={cloudSlashIcon}
    title="No connection"
    description="Unable to connect to the server. Please check your connection and try again."
    contents={actionsContents}
  />
</ComponentExample>

<h2>Minimal</h2>
<p>At minimum, only a title is required.</p>
<ComponentExample code={minimalCode}>
  <Empty title="Nothing here" />
</ComponentExample>

<h2 id="empty-api">API Reference</h2>
<PropsTable component="Empty" />
