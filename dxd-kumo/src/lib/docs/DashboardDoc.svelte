<script>
  import DashboardTemplate from './DashboardTemplate.svelte';
  import LinkButton from '../custom/LinkButton.svelte';
</script>

<h1>Dashboard</h1>

<p>
  An edge operations console assembled from Kumo components. Three full-page
  examples share one shell: Overview for triage, Traffic for request and cache
  analysis, and Deployments for status and retries. They open without the
  documentation shell, so each renders at viewport size. This is a layout
  template, not a package component: copy it into an app and replace the sample
  data with live values.
</p>

<div class="flex flex-wrap gap-2">
  <LinkButton href="/dashboard.html" variant="secondary" size="sm">
    Open overview
  </LinkButton>
  <LinkButton href="/traffic.html" variant="secondary" size="sm">
    Open traffic
  </LinkButton>
  <LinkButton href="/deployments.html" variant="secondary" size="sm">
    Open deployments
  </LinkButton>
</div>

<p>
  The embedded preview below is the overview page at a fixed 720px height.
</p>

<div class="not-prose mt-6">
  <DashboardTemplate />
</div>

<h2>What is included</h2>

<ul>
  <li><strong>Sidebar</strong> with the Cloudflare logo and three section destinations. The active item follows the scroll position.</li>
  <li><strong>App bar filter</strong> that narrows the deployments table as you type.</li>
  <li><strong>Attention panel</strong> naming the failed deployment, its cause, and a retry action with queued, retrying, and live states.</li>
  <li><strong>Metrics strip</strong> for requests, error rate, and P95 latency, visibly labelled as sample data.</li>
  <li><strong>Traffic section</strong> with a chart titled by the question it answers and a regional breakdown using <code>Meter</code>.</li>
  <li><strong>Deployments table</strong> ordered by the deciding field (status), with an empty state when the filter matches nothing and CSV export for the visible rows.</li>
</ul>

<h2>Design decisions</h2>

<ul>
  <li>The failure panel is the focal point because the screen exists to find and fix the thing that is broken.</li>
  <li>The three metrics share one strip instead of four equal cards, so they support the failure instead of competing with it.</li>
  <li>The chart is titled <em>Requests per hour: cached vs origin</em> because a chart without a question is decoration.</li>
  <li>Status is the first table column because it decides whether the reader needs to act.</li>
  <li>Orange is reserved for the brand, the primary action, and the origin series. Status colors are semantic only.</li>
</ul>

<h2>States and behavior</h2>

<p>
  The retry button moves the failed row from Failed to Retrying to Live and
  announces the result. A filter with no matches renders an empty state with a
  clear action. CSV export contains the rows currently visible. Navigation
  scrolls to real sections, and the mobile sheet closes after a destination is
  chosen.
</p>

<h2>Responsive behavior</h2>

<p>
  Below the sidebar breakpoint the navigation becomes a contained sheet opened
  from the app bar. The metrics strip collapses to one column, the chart stacks
  above the region panel, and the table scrolls horizontally inside its card
  instead of widening the page.
</p>

<h2>Using the template</h2>

<p>
  The source is <code>src/lib/docs/DashboardTemplate.svelte</code> and its
  navigation is <code>src/lib/docs/DashboardNav.svelte</code>. Both import from
  local paths so the docs page can render without a package install. In an
  application, import the same names from <code>@dxd/kumo</code> and keep the
  layout classes.
</p>

<p>
  The arrays at the top of the template hold the sample metrics, regions, and
  deployments. Replace them with your own data. The chart is inline SVG, so it
  uses no chart runtime and inherits the active theme through
  <code>currentColor</code>.
</p>