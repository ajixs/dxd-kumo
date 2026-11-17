<script>
  // Host for the PageHeader audit: breadcrumbs + generated tabs, no children.
  import { Breadcrumbs, PageHeader } from '../../src/lib/custom/index.js';

  let { withActions = false } = $props();

  const tabs = [
    { label: 'General', value: 'general' },
    { label: 'Security', value: 'security' },
    { label: 'Notifications', value: 'notifications' },
  ];
</script>

{#snippet crumbs()}
  <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Projects' }]} />
{/snippet}

{#snippet actions()}
  <button type="button" class="rounded bg-kumo-brand px-3 py-1 text-white">Deploy</button>
{/snippet}

<!--
  Two hosts in one: the plain case must have a COMPLETELY EMPTY body, because
  that is the shape that triggered the bug — PageHeader passes `tabs` with no
  children, and Svelte still supplies a snippet, so TabsRoot's `{#if children}`
  was always true and the generated list never ran. Adding any markup here would
  hide the regression.
-->
{#if withActions}
  <PageHeader breadcrumbs={crumbs} {tabs} defaultTab="general">
    {@render actions()}
  </PageHeader>
{:else}
  <PageHeader breadcrumbs={crumbs} {tabs} defaultTab="general" />
{/if}
