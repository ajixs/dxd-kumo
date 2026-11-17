<script>
  // Host for the Empty audit: sizes, command line, actions, minimal, icon snippet.
  import { Empty, Icon } from '../../src/lib/custom/index.js';

  let { mode = 'basic', size = 'base' } = $props();
</script>

{#snippet dbIcon()}
  <Icon name="database" size={48} />
{/snippet}

{#snippet actions()}
  <button type="button" class="rounded bg-kumo-brand px-3 py-1 text-white">Retry</button>
  <button type="button" class="rounded px-3 py-1">Go Back</button>
{/snippet}

{#if mode === 'basic'}
  <Empty title="No packages found" description="Get started by installing your first package." />
{:else if mode === 'sized'}
  <Empty {size} title="No data available" description="There is no data to display." />
{:else if mode === 'command'}
  <Empty title="No projects found" commandLine="npm create kumo-project" />
{:else if mode === 'actions'}
  <Empty title="No connection" description="Check your network." contents={actions} />
{:else if mode === 'minimal'}
  <Empty title="Nothing here" />
{:else if mode === 'icon'}
  <Empty title="No databases" icon={dbIcon} />
{/if}
