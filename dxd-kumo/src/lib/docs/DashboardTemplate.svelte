<script>
  // Design read: edge operations console for developers, in Kumo's restrained
  // technical language, dial ENERGY 1 / RHYTHM 2 / MOTION 1.
  //
  // Focal point: the failed deployment. The screen's job is triage, so the
  // failure and its retry sit above the supporting metrics. Metrics are one
  // compact strip, not four equal cards; the chart answers a named question;
  // the table puts the deciding field (Status) first.
  //
  // Every control works: nav scrolls to a real section, the filter narrows the
  // table, Export downloads the visible rows, and Retry moves the failed row
  // through Retrying to Live. All values are sample data and labelled as such.
  import { onDestroy } from 'svelte';
  import CloudflareLogo from '../custom/CloudflareLogo.svelte';
  import Sidebar from '../custom/sidebar-compound.js';
  import Icon from '../custom/Icon.svelte';
  import Button from '../custom/Button.svelte';
  import Badge from '../custom/Badge.svelte';
  import LayerCard from '../custom/LayerCard.svelte';
  import PageHeader from '../custom/PageHeader.svelte';
  import Breadcrumbs from '../custom/breadcrumbs-compound.js';
  import Meter from '../custom/Meter.svelte';
  import Table from '../custom/table-compound.js';
  import Input from '../custom/Input.svelte';
  import DashboardNav from './DashboardNav.svelte';
  import {
    OVERVIEW_METRICS,
    TRAFFIC_METRICS,
    DEPLOYMENT_METRICS,
    REGIONS,
    TRAFFIC_PATHS,
    INITIAL_DEPLOYMENTS,
    TOTAL_REQUESTS_LABEL,
    buildHourlyRequests,
    formatPathRequests,
  } from './dashboard-data.js';

  let { fullscreen = false, view = 'overview' } = $props();

  const overviewMetrics = OVERVIEW_METRICS;
  const trafficMetrics = TRAFFIC_METRICS;
  const deploymentMetrics = DEPLOYMENT_METRICS;

  const metrics = $derived(
    view === 'traffic'
      ? trafficMetrics
      : view === 'deployments'
        ? deploymentMetrics
        : overviewMetrics
  );

  const metricsCaption = $derived(
    view === 'deployments'
      ? 'Compared with the previous 7 days. Values are sample data.'
      : 'Compared with the previous 24 hours. Values are sample data.'
  );

  const regions = REGIONS;
  const trafficPaths = TRAFFIC_PATHS;

  let deployments = $state(INITIAL_DEPLOYMENTS.map((deployment) => ({ ...deployment })));

  let query = $state('');
  let exportMessage = $state('');
  let retryTimer;

  const attention = $derived(
    deployments.find((deployment) => deployment.project === 'image-worker') ?? deployments[0]
  );

  const filteredDeployments = $derived.by(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return deployments;
    return deployments.filter((deployment) =>
      [deployment.project, deployment.environment, deployment.status, deployment.commit].some((value) =>
        value.toLowerCase().includes(needle)
      )
    );
  });

  const hourly = buildHourlyRequests();
  const chart = $derived.by(() => {
    const width = 640;
    const height = 180;
    const totals = hourly.map((hour) => hour.total);
    const maxTotal = Math.max(...totals);
    const scale = maxTotal * 1.08;
    const xFor = (index) => (index / (hourly.length - 1)) * width;
    const yFor = (value) => height - 6 - (value / scale) * (height - 12);
    const toPath = (values) =>
      values
        .map((value, index) => `${index ? 'L' : 'M'}${xFor(index).toFixed(1)} ${yFor(value).toFixed(1)}`)
        .join(' ');
    const originPath = toPath(totals);
    const cachedPath = toPath(hourly.map((hour) => hour.cached));
    const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => Math.round((ratio * scale) / 1000) * 1000);
    return {
      originPath,
      originArea: `${originPath} L${width} ${height} L0 ${height} Z`,
      cachedPath,
      yTicks,
      yTicksK: yTicks.map((value) => `${(value / 1000).toFixed(0)}K`),
      yTicksY: yTicks.map((value) => yFor(value)),
      peakHour: hourly.findIndex((hour) => hour.total === maxTotal),
    };
  });

  function clearFilter() {
    query = '';
  }

  function retryDeployment() {
    const row = deployments.find((deployment) => deployment.project === 'image-worker');
    if (!row || row.status !== 'Failed') return;
    row.status = 'Retrying';
    row.statusVariant = 'warning';
    retryTimer = setTimeout(() => {
      row.status = 'Live';
      row.statusVariant = 'success';
      row.time = 'just now';
      retryTimer = undefined;
    }, 1600);
  }

  function exportCsv() {
    const header = ['Status', 'Project', 'Environment', 'Commit', 'Deployed'];
    const rows = filteredDeployments.map((deployment) => [
      deployment.status,
      deployment.project,
      deployment.environment,
      deployment.commit,
      deployment.time,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
      .join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'deployments-sample.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
    exportMessage = `Exported ${filteredDeployments.length} rows as sample data.`;
  }

  onDestroy(() => clearTimeout(retryTimer));
</script>

{#snippet warningIcon()}<Icon name="warning-fill" size={18} />{/snippet}
{#snippet successIcon()}<Icon name="check-circle" size={18} />{/snippet}
{#snippet downloadIcon()}<Icon name="download-simple" size={16} />{/snippet}

<div
  data-dashboard-template
  class="not-prose relative w-full overflow-hidden bg-kumo-base {fullscreen ? 'h-dvh' : 'h-[720px] rounded-xl border border-kumo-line shadow-sm'}"
>
  <Sidebar.Provider contained defaultOpen class="h-full min-h-0!">
    <Sidebar>
      <Sidebar.Header class="group-data-[state=collapsed]/sidebar:px-2">
        <a
          href="#blocks/dashboard"
          class="flex min-w-0 items-center rounded-md group-data-[state=collapsed]/sidebar:justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-kumo-brand"
          aria-label="Cloudflare dashboard home"
        >
          <CloudflareLogo
            variant="full"
            class="h-5 w-auto shrink-0 group-data-[state=collapsed]/sidebar:hidden"
          />
          <CloudflareLogo
            variant="glyph"
            class="hidden h-4 w-auto shrink-0 group-data-[state=collapsed]/sidebar:block"
          />
        </a>
      </Sidebar.Header>

      <Sidebar.Content>
        <DashboardNav active={view} />
      </Sidebar.Content>

      <Sidebar.Footer>
        <div class="flex w-full min-w-0 items-center gap-2 group-data-[state=collapsed]/sidebar:justify-center">
          <div class="flex min-w-0 flex-1 items-center gap-2 group-data-[state=collapsed]/sidebar:hidden">
            <span
              class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-kumo-fill text-kumo-subtle"
              aria-hidden="true"
            >
              <Icon name="grid-four" size={16} />
            </span>
            <div class="min-w-0 flex-1 leading-tight">
              <p class="truncate text-xs font-medium text-kumo-default">Sample workspace</p>
              <p class="truncate text-[11px] text-kumo-subtle">Demo data</p>
            </div>
          </div>
          <Sidebar.Trigger class="shrink-0" />
        </div>
      </Sidebar.Footer>
    </Sidebar>

    <main class="flex min-w-0 flex-1 flex-col overflow-hidden bg-kumo-recessed">
      <div class="flex h-[58px] shrink-0 items-center gap-2 border-b border-kumo-line bg-kumo-base px-3 sm:px-4">
        <Sidebar.Trigger class="md:hidden" />
        <a
          href="#blocks/dashboard"
          class="flex items-center rounded-md md:hidden"
          aria-label="Cloudflare dashboard home"
        >
          <CloudflareLogo variant="glyph" class="h-5 w-auto" />
        </a>

        {#if view !== 'traffic'}
          <span class="shrink-0 text-xs font-medium text-kumo-subtle">Filter</span>
          <Input
            size="base"
            class="h-8 min-w-0 flex-1 max-w-xs text-sm"
            aria-label="Filter deployments"
            placeholder="Project, status, or commit"
            bind:value={query}
          />
        {:else}
          <span class="text-xs text-kumo-subtle">Last 24 hours</span>
        {/if}
      </div>

      <div class="min-h-0 flex-1 overflow-y-auto">
        <div>
          {#snippet crumbs()}
            <Breadcrumbs>
              <Breadcrumbs.Link href="/dashboard.html">Dashboard</Breadcrumbs.Link>
              <Breadcrumbs.Separator />
              <Breadcrumbs.Current>
                {view === 'traffic' ? 'Traffic' : view === 'deployments' ? 'Deployments' : 'Edge overview'}
              </Breadcrumbs.Current>
            </Breadcrumbs>
          {/snippet}

          <PageHeader
            class="pr-3 [&>div]:flex-wrap [&>div]:gap-y-2 [&>div:first-child]:pl-3 [&_h1]:text-2xl md:[&_h1]:text-3xl"
            breadcrumbs={crumbs}
            title={view === 'traffic' ? 'Traffic' : view === 'deployments' ? 'Deployments' : 'Edge overview'}
            description={view === 'traffic'
              ? 'Requests, cache, and origin share for the last 24 hours. Values are sample data.'
              : view === 'deployments'
                ? 'Deployment status, build time, and retry state. Values are sample data.'
                : 'Triage failed deployments and traffic changes before they reach users. Values in this preview are sample data.'}
          >
            <Badge variant="outline" title="Demo values, not live metrics">Sample data</Badge>
            {#if view !== 'traffic'}
              <Button
                variant="secondary"
                size="sm"
                icon={downloadIcon}
                disabled={filteredDeployments.length === 0}
                onclick={exportCsv}
              >
                Export CSV
              </Button>
            {/if}
          </PageHeader>

          <div class="space-y-4 p-4">
            {#if view !== 'traffic'}
            <LayerCard
              class="border p-4 {attention.status === 'Live'
                ? 'border-kumo-success/40 bg-kumo-success-tint/40'
                : 'border-kumo-warning/40 bg-kumo-warning-tint/50'}"
            >
              <div class="flex flex-col gap-3 sm:flex-row sm:items-start">
                <span
                  class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-kumo-base ring-1 {attention.status ===
                  'Live'
                    ? 'text-kumo-success ring-kumo-success/20'
                    : 'text-kumo-warning ring-kumo-warning/20'}"
                  aria-hidden="true"
                >
                  {#if attention.status === 'Live'}
                    {@render successIcon()}
                  {:else}
                    {@render warningIcon()}
                  {/if}
                </span>
                <div class="min-w-0 flex-1" aria-live="polite">
                  <div class="flex flex-wrap items-center gap-2">
                    <h2 class="text-sm font-semibold text-kumo-default">
                      {attention.status === 'Live' ? 'Deployment recovered' : 'Deployment needs attention'}
                    </h2>
                    <Badge variant={attention.statusVariant} appearance="dot">
                      {attention.status}
                    </Badge>
                  </div>
                  <p class="mt-1 text-sm text-kumo-default">
                    {#if attention.status === 'Live'}
                      <strong>{attention.project}</strong> is live again after a successful retry (demo).
                    {:else if attention.status === 'Retrying'}
                      <strong>{attention.project}</strong> retry is queued. The previous version is still
                      serving production traffic.
                    {:else}
                      <strong>{attention.project}</strong> failed to deploy {attention.time}. The previous
                      version is still serving production traffic.
                    {/if}
                  </p>
                  {#if attention.status !== 'Live'}
                    <p class="mt-1 text-xs text-kumo-default">
                      Build exited with code 1 in <code class="font-mono">wrangler deploy</code>.
                    </p>
                  {/if}
                  {#if attention.status === 'Retrying'}
                    <p class="mt-2 text-xs font-medium text-kumo-warning">
                      Build running. This preview updates when the retry finishes.
                    </p>
                  {/if}
                </div>
                {#if attention.status !== 'Live'}
                  <Button
                    variant="primary"
                    size="sm"
                    loading={attention.status === 'Retrying'}
                    disabled={attention.status === 'Retrying'}
                    onclick={retryDeployment}
                  >
                    Retry deployment
                  </Button>
                {/if}
              </div>
            </LayerCard>
            {/if}

            <LayerCard class="grid overflow-hidden sm:grid-cols-3">
              {#each metrics as metric, index (metric.label)}
                <div
                  class="p-4 {index < metrics.length - 1
                    ? 'border-b border-kumo-line sm:border-b-0 sm:border-r'
                    : ''}"
                >
                  <p class="text-xs font-medium text-kumo-subtle">{metric.label}</p>
                  <div class="mt-1 flex flex-wrap items-baseline gap-2">
                    <span class="text-2xl font-semibold tabular-nums text-kumo-default">
                      {metric.value}
                    </span>
                    <Badge variant={metric.trend}>{metric.change}</Badge>
                  </div>
                </div>
              {/each}
              <p class="border-t border-kumo-line px-4 py-2 text-[11px] text-kumo-subtle sm:col-span-3">
                {metricsCaption}
              </p>
            </LayerCard>
          </div>
        </div>

        {#if view !== 'deployments'}
        <div class="p-4 pt-0">
          <div class="grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">
            <LayerCard class="p-4">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 class="text-sm font-semibold text-kumo-default">
                    Requests per hour: cached vs origin
                  </h2>
                  <p class="mt-0.5 text-xs text-kumo-subtle">Last 24 hours, sample data</p>
                </div>
                <div class="flex items-center gap-3 text-[11px] text-kumo-subtle">
                  <span class="flex items-center gap-1.5">
                    <span class="h-0.5 w-4 rounded bg-kumo-brand"></span>
                    Origin
                  </span>
                  <span class="flex items-center gap-1.5">
                    <span class="h-0 w-4 border-t-2 border-dashed border-kumo-success"></span>
                    Cached
                  </span>
                </div>
              </div>

              <div class="mt-4 flex gap-2">
                <div
                  class="flex flex-col justify-between py-0.5 text-right text-[10px] text-kumo-subtle"
                  aria-hidden="true"
                >
                  {#each chart.yTicksK as label (label)}
                    <span>{label}</span>
                  {/each}
                </div>
                <svg
                  viewBox="0 0 640 180"
                  class="h-44 min-w-0 flex-1 text-kumo-brand"
                  preserveAspectRatio="none"
                  role="img"
                  aria-label="Requests per hour over the last 24 hours, cached and origin series, {TOTAL_REQUESTS_LABEL} total requests"
                >
                  <defs>
                    <linearGradient id="dashboard-requests-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="currentColor" stop-opacity="0.28" />
                      <stop offset="100%" stop-color="currentColor" stop-opacity="0" />
                    </linearGradient>
                  </defs>
                  {#each chart.yTicksY as y (y)}
                    <line
                      x1="0"
                      y1={y}
                      x2="640"
                      y2={y}
                      stroke="var(--color-kumo-hairline)"
                      stroke-width="1"
                      stroke-dasharray="4 4"
                    />
                  {/each}
                  <path
                    d={chart.originArea}
                    fill="url(#dashboard-requests-area)"
                  />
                  <path
                    d={chart.originPath}
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                    stroke-linecap="round"
                  />
                  <path
                    class="text-kumo-success"
                    d={chart.cachedPath}
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-dasharray="5 4"
                    stroke-linecap="round"
                  />
                </svg>
              </div>

              <div
                class="mt-1 flex justify-between pl-8 text-[10px] font-medium text-kumo-subtle"
              >
                <span>00:00</span>
                <span>06:00</span>
                <span>12:00</span>
                <span>18:00</span>
                <span>Now</span>
              </div>
            </LayerCard>

            <LayerCard class="p-4">
              <h2 class="text-sm font-semibold text-kumo-default">Request origins</h2>
              <p class="mt-0.5 text-xs text-kumo-subtle">
                Share of requests in the last 24 hours. Sample data.
              </p>
              <div class="mt-4 space-y-3.5">
                {#each regions as region (region.name)}
                  <Meter
                    label={region.name}
                    value={region.value}
                    customValue={`${region.value}%`}
                  />
                {/each}
              </div>
            </LayerCard>
          </div>
        </div>
        {/if}

        {#if view === 'traffic'}
          <div class="p-4 pt-0">
            <LayerCard class="overflow-hidden">
              <div class="border-b border-kumo-line px-4 py-3">
                <h2 class="text-sm font-semibold text-kumo-default">Top paths</h2>
                <p class="mt-0.5 text-xs text-kumo-subtle">
                  Five busiest paths in the last 24 hours. Sample data.
                </p>
              </div>
              <div class="overflow-x-auto">
                <Table class="min-w-[520px]">
                  <Table.Header>
                    <Table.Row>
                      <Table.Head>Path</Table.Head>
                      <Table.Head>Requests</Table.Head>
                      <Table.Head>Cached</Table.Head>
                      <Table.Head>P95</Table.Head>
                    </Table.Row>
                  </Table.Header>
                  <Table.Body>
                    {#each trafficPaths as item (item.path)}
                      <Table.Row>
                        <Table.Cell>
                          <span class="font-mono text-xs text-kumo-default">{item.path}</span>
                        </Table.Cell>
                        <Table.Cell>{formatPathRequests(item.requests)}</Table.Cell>
                        <Table.Cell>{item.cached}</Table.Cell>
                        <Table.Cell>{item.p95}</Table.Cell>
                      </Table.Row>
                    {/each}
                  </Table.Body>
                </Table>
              </div>
            </LayerCard>
          </div>
        {/if}

        {#if view !== 'traffic'}
        <div class="p-4 pt-0">
          <LayerCard class="overflow-hidden">
            <div
              class="flex flex-wrap items-start justify-between gap-2 border-b border-kumo-line px-4 py-3"
            >
              <div>
                <h2 class="text-sm font-semibold text-kumo-default">Recent deployments</h2>
                <p class="mt-0.5 text-xs text-kumo-subtle">
                  {filteredDeployments.length} of {deployments.length} shown{query
                    ? ` for “${query}”`
                    : ''}. Sample data.
                </p>
              </div>
              {#if query}
                <Button variant="ghost" size="xs" onclick={clearFilter}>Clear filter</Button>
              {/if}
            </div>

            <div class="overflow-x-auto">
              <Table class="min-w-[620px]">
                <Table.Header>
                  <Table.Row>
                    <Table.Head>Status</Table.Head>
                    <Table.Head>Project</Table.Head>
                    <Table.Head>Environment</Table.Head>
                    <Table.Head>Commit</Table.Head>
                    <Table.Head>Deployed</Table.Head>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {#each filteredDeployments as deployment (deployment.project)}
                    <Table.Row>
                      <Table.Cell>
                        <Badge variant={deployment.statusVariant} appearance="dot">
                          {deployment.status}
                        </Badge>
                      </Table.Cell>
                      <Table.Cell>
                        <span class="font-medium text-kumo-default">{deployment.project}</span>
                      </Table.Cell>
                      <Table.Cell>
                        <Badge variant="outline">{deployment.environment}</Badge>
                      </Table.Cell>
                      <Table.Cell>
                        <span class="font-mono text-xs text-kumo-subtle">{deployment.commit}</span>
                      </Table.Cell>
                      <Table.Cell>
                        <span class="text-xs text-kumo-subtle">{deployment.time}</span>
                      </Table.Cell>
                    </Table.Row>
                  {:else}
                    <Table.Row>
                      <Table.Cell colspan={5} class="py-8 text-center">
                        <p class="text-sm text-kumo-default">
                          No deployments match “{query}”.
                        </p>
                        <Button
                          variant="secondary"
                          size="sm"
                          class="mx-auto mt-3"
                          onclick={clearFilter}
                        >
                          Clear filter
                        </Button>
                      </Table.Cell>
                    </Table.Row>
                  {/each}
                </Table.Body>
              </Table>
            </div>
          </LayerCard>
        </div>
        {/if}

        <span class="sr-only" aria-live="polite">{exportMessage}</span>
      </div>
    </main>
  </Sidebar.Provider>
</div>