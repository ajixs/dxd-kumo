<!-- Test-only host for EChart: holds reactive props so tests can change them
     after mount (Svelte 5 removed the legacy $set component API). -->
<script>
  import EChart from '../../src/lib/custom/EChart.svelte';

  let { initial = {} } = $props();

  let isDarkMode = $state(!!initial.isDarkMode);
  let options = $state(initial.options ?? { series: [] });
  let onEvents = $state(initial.onEvents ?? {});

  export function setDarkMode(value) {
    isDarkMode = value;
  }
  export function setOptions(value) {
    options = value;
  }
  export function setEvents(value) {
    onEvents = value;
  }
</script>

<EChart
  echarts={initial.echarts}
  {options}
  {isDarkMode}
  {onEvents}
  className={initial.className}
  height={initial.height}
  aspectRatio={initial.aspectRatio}
  optionUpdateBehavior={initial.optionUpdateBehavior}
/>
