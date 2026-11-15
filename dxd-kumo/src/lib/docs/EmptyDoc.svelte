<script>
  import Empty from '../custom/Empty.svelte';
  import Icon from '../custom/Icon.svelte';
  import Button from '../custom/Button.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const introCode = `<script>
  import { Empty, Icon, Button } from '@dxd/kumo';
<\/script>

{#snippet packageIcon()}
  <Icon name="package" size={48} />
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

<Empty
  icon={packageIcon}
  title="No packages found"
  description="Get started by installing your first package."
  commandLine="npm install @cloudflare/kumo"
  contents={emptyContents}
/>`;
  const barrelCode = `import { Empty } from '@dxd/kumo';`;
  const granularCode = `import { Empty } from '@dxd/kumo/components/empty';`;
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
  const basicCode = `<script>
  import { Empty } from '@dxd/kumo';
<\/script>

<Empty
  title="No results found"
  description="Try adjusting your search or filter to find what you're looking for."
/>`;
  const sizesCode = `<script>
  import { Empty } from '@dxd/kumo';
<\/script>

{#snippet databaseIconSm()}
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class="text-kumo-inactive">
    <path d="M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64ZM69.61,53.08C85.07,44.65,105.81,40,128,40s42.93,4.65,58.39,13.08C200.12,60.57,208,70.38,208,80s-7.88,19.43-21.61,26.92C170.93,115.35,150.19,120,128,120s-42.93-4.65-58.39-13.08C55.88,99.43,48,89.62,48,80S55.88,60.57,69.61,53.08ZM186.39,202.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z" />
  </svg>
{/snippet}

{#snippet databaseIcon()}
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class="text-kumo-inactive">
    <path d="M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64ZM69.61,53.08C85.07,44.65,105.81,40,128,40s42.93,4.65,58.39,13.08C200.12,60.57,208,70.38,208,80s-7.88,19.43-21.61,26.92C170.93,115.35,150.19,120,128,120s-42.93-4.65-58.39-13.08C55.88,99.43,48,89.62,48,80S55.88,60.57,69.61,53.08ZM186.39,202.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z" />
  </svg>
{/snippet}

{#snippet databaseIconLg()}
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class="text-kumo-inactive">
    <path d="M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64ZM69.61,53.08C85.07,44.65,105.81,40,128,40s42.93,4.65,58.39,13.08C200.12,60.57,208,70.38,208,80s-7.88,19.43-21.61,26.92C170.93,115.35,150.19,120,128,120s-42.93-4.65-58.39-13.08C55.88,99.43,48,89.62,48,80S55.88,60.57,69.61,53.08ZM186.39,202.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z" />
  </svg>
{/snippet}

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
</div>`;
  const withCommandCode = `<script>
  import { Empty } from '@dxd/kumo';
<\/script>

{#snippet folderOpenIcon()}
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class="text-kumo-inactive">
    <path d="M245,110.64A16,16,0,0,0,232,104H216V88a16,16,0,0,0-16-16H130.67L102.94,51.2a16.14,16.14,0,0,0-9.6-3.2H40A16,16,0,0,0,24,64V208h0a8,8,0,0,0,8,8H211.1a8,8,0,0,0,7.59-5.47l28.49-85.47A16.05,16.05,0,0,0,245,110.64ZM93.34,64,123.2,86.4A8,8,0,0,0,128,88h72v16H69.77a16,16,0,0,0-15.18,10.94L40,158.7V64Zm112,136H43.1l26.67-80H232Z" />
  </svg>
{/snippet}

<Empty
  icon={folderOpenIcon}
  title="No projects found"
  description="Get started by creating your first project using the command below."
  commandLine="npm create kumo-project"
/>`;
  const withActionsCode = `<script>
  import { Empty, Button } from '@dxd/kumo';
<\/script>

{#snippet cloudSlashIcon()}
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class="text-kumo-inactive">
    <path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L81.32,88.55l-.06.12A65,65,0,0,0,72,88a64,64,0,0,0,0,128h88a87.34,87.34,0,0,0,31.8-5.93l10.28,11.31a8,8,0,1,0,11.84-10.76ZM160,200H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.3.12A88.4,88.4,0,0,0,72,128a8,8,0,0,0,16,0,72.25,72.25,0,0,1,5.06-26.54l87,95.7A71.66,71.66,0,0,1,160,200Zm88-72a87.89,87.89,0,0,1-22.35,58.61A8,8,0,0,1,213.71,176,72,72,0,0,0,117.37,70a8,8,0,0,1-9.48-12.89A88,88,0,0,1,248,128Z" />
  </svg>
{/snippet}

{#snippet actions()}
  <div class="flex gap-2">
    <Button variant="primary">Retry</Button>
    <Button variant="secondary">Go Back</Button>
  </div>
{/snippet}

<Empty
  icon={cloudSlashIcon}
  title="No connection"
  description="Unable to connect to the server. Please check your connection and try again."
  contents={actions}
/>`;
  const minimalCode = `<script>
  import { Empty } from '@dxd/kumo';
<\/script>

<Empty title="Nothing here" />`;
</script>

{#snippet packageIcon()}
  <Icon name="package" size={48} />
{/snippet}

{#snippet databaseIconSm()}
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class="text-kumo-inactive">
    <path d="M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64ZM69.61,53.08C85.07,44.65,105.81,40,128,40s42.93,4.65,58.39,13.08C200.12,60.57,208,70.38,208,80s-7.88,19.43-21.61,26.92C170.93,115.35,150.19,120,128,120s-42.93-4.65-58.39-13.08C55.88,99.43,48,89.62,48,80S55.88,60.57,69.61,53.08ZM186.39,202.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z" />
  </svg>
{/snippet}

{#snippet databaseIcon()}
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class="text-kumo-inactive">
    <path d="M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64ZM69.61,53.08C85.07,44.65,105.81,40,128,40s42.93,4.65,58.39,13.08C200.12,60.57,208,70.38,208,80s-7.88,19.43-21.61,26.92C170.93,115.35,150.19,120,128,120s-42.93-4.65-58.39-13.08C55.88,99.43,48,89.62,48,80S55.88,60.57,69.61,53.08ZM186.39,202.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z" />
  </svg>
{/snippet}

{#snippet databaseIconLg()}
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class="text-kumo-inactive">
    <path d="M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64ZM69.61,53.08C85.07,44.65,105.81,40,128,40s42.93,4.65,58.39,13.08C200.12,60.57,208,70.38,208,80s-7.88,19.43-21.61,26.92C170.93,115.35,150.19,120,128,120s-42.93-4.65-58.39-13.08C55.88,99.43,48,89.62,48,80S55.88,60.57,69.61,53.08ZM186.39,202.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z" />
  </svg>
{/snippet}

{#snippet folderOpenIcon()}
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class="text-kumo-inactive">
    <path d="M245,110.64A16,16,0,0,0,232,104H216V88a16,16,0,0,0-16-16H130.67L102.94,51.2a16.14,16.14,0,0,0-9.6-3.2H40A16,16,0,0,0,24,64V208h0a8,8,0,0,0,8,8H211.1a8,8,0,0,0,7.59-5.47l28.49-85.47A16.05,16.05,0,0,0,245,110.64ZM93.34,64,123.2,86.4A8,8,0,0,0,128,88h72v16H69.77a16,16,0,0,0-15.18,10.94L40,158.7V64Zm112,136H43.1l26.67-80H232Z" />
  </svg>
{/snippet}

{#snippet cloudSlashIcon()}
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class="text-kumo-inactive">
    <path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L81.32,88.55l-.06.12A65,65,0,0,0,72,88a64,64,0,0,0,0,128h88a87.34,87.34,0,0,0,31.8-5.93l10.28,11.31a8,8,0,1,0,11.84-10.76ZM160,200H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.3.12A88.4,88.4,0,0,0,72,128a8,8,0,0,0,16,0,72.25,72.25,0,0,1,5.06-26.54l87,95.7A71.66,71.66,0,0,1,160,200Zm88-72a87.89,87.89,0,0,1-22.35,58.61A8,8,0,0,1,213.71,176,72,72,0,0,0,117.37,70a8,8,0,0,1-9.48-12.89A88,88,0,0,1,248,128Z" />
  </svg>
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

{#snippet actions()}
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
    contents={actions}
  />
</ComponentExample>

<h2>Minimal</h2>
<p>At minimum, only a title is required.</p>
<ComponentExample code={minimalCode}>
  <Empty title="Nothing here" />
</ComponentExample>

<h2 id="empty-api">API Reference</h2>
<PropsTable component="Empty" />
