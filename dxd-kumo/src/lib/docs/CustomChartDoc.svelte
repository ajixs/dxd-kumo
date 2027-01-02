<script>
  // CustomChartDoc — docs page for the generic `Chart` component
  // (port of upstream kumo-docs-astro `charts/custom.mdx`).
  //
  // Mirrors the two upstream demos: a basic pie chart and an HTML tooltip using
  // `dangerousHtmlFormatter`.
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import CustomChartBasic from './demos/custom-chart/Basic.svelte';
  import CustomChartTooltip from './demos/custom-chart/CustomTooltip.svelte';
  import introCode from './demos/custom-chart/Basic.svelte?raw';
  import tooltipCode from './demos/custom-chart/CustomTooltip.svelte?raw';
  import { useIsDarkMode } from './use-is-dark-mode.svelte.js';

  const isDarkMode = useIsDarkMode();
</script>

<h1>Custom Chart</h1>
<p>A base wrapper around Apache ECharts with full control over the option object. Use this component when you need a chart type not covered by a higher-level Kumo chart.</p>

<h2>Custom Chart</h2>
<ComponentExample code={introCode}>
  <CustomChartBasic isDarkMode={isDarkMode()} />
</ComponentExample>
<h2>Custom Tooltip with HTML</h2>
<p>
  For tooltips that require custom HTML formatting, use the
  <code>dangerousHtmlFormatter</code> property instead of the standard
  <code>formatter</code>. This makes the security implications more explicit.
  When using <code>dangerousHtmlFormatter</code>, it is <strong>strongly
  recommended</strong> to sanitize any user-provided content using
  <code>echarts.format.encodeHTML</code> to prevent XSS vulnerabilities.
</p>
<ComponentExample code={tooltipCode}>
  <CustomChartTooltip isDarkMode={isDarkMode()} />
</ComponentExample>

<PropsTable component="Chart" />
