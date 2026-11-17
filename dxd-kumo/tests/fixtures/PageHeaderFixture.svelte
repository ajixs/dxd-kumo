<script>
  // Fixture exercising the PageHeader block for the vitest suite
  // (mount, class strings, and prop behavior parity with upstream).
  import PageHeader from '../../src/lib/custom/PageHeader.svelte';
  import Breadcrumbs from '../../src/lib/custom/breadcrumbs-compound.js';
  import Button from '../../src/lib/custom/Button.svelte';

  let heroValue = $state('');

  const heroTabs = [
    { label: 'Overview', value: 'overview' },
    { label: 'Metrics', value: 'metrics' },
    { label: 'Settings', value: 'settings' },
  ];
</script>

<div>
  <div data-testid="basic">
    <PageHeader breadcrumbs={basicBreadcrumbs} />
  </div>

  <div data-testid="with-title">
    <PageHeader
      breadcrumbs={basicBreadcrumbs}
      title="Page title"
      description="Action-led, value-oriented description of what this page does."
    />
  </div>

  <div data-testid="with-tabs">
    <PageHeader
      breadcrumbs={basicBreadcrumbs}
      tabs={heroTabs}
      defaultTab="overview"
    />
  </div>

  <div data-testid="with-actions">
    <PageHeader
      breadcrumbs={basicBreadcrumbs}
      tabs={heroTabs}
      defaultTab="overview"
    >
      <Button variant="primary" size="base">Deploy</Button>
    </PageHeader>
  </div>

  <!-- Actions WITHOUT tabs. This is the common case: a title with an action
       button and no tab bar. It was not covered, and the component silently
       dropped the children. -->
  <div data-testid="title-with-actions">
    <PageHeader
      breadcrumbs={basicBreadcrumbs}
      title="Targets"
      description="Everything being monitored."
    >
      <Button variant="primary" size="base">Add target</Button>
    </PageHeader>
  </div>

  <div data-testid="spacing-compact">
    <PageHeader breadcrumbs={basicBreadcrumbs} spacing="compact" />
  </div>

  <div data-testid="spacing-relaxed">
    <PageHeader breadcrumbs={basicBreadcrumbs} spacing="relaxed" />
  </div>

  <div data-testid="extra-class">
    <PageHeader breadcrumbs={basicBreadcrumbs} className="w-full" />
  </div>

  <div data-testid="on-change">
    <PageHeader
      breadcrumbs={basicBreadcrumbs}
      tabs={heroTabs}
      defaultTab="overview"
      onValueChange={(v) => (heroValue = v)}
    />
  </div>

  <p data-testid="hero-value">{heroValue}</p>
</div>

{#snippet basicBreadcrumbs()}
  <Breadcrumbs>
    <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Current>Dashboard</Breadcrumbs.Current>
  </Breadcrumbs>
{/snippet}
