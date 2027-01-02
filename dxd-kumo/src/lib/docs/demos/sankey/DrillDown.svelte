<script>
  import { SankeyChart, ChartPalette } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { SankeyChart as SankeyChartType } from 'echarts/charts';
  import { TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([SankeyChartType, TooltipComponent, CanvasRenderer]);

  // Theme state: point this at your own dark-mode source.
  let { isDarkMode = false } = $props();

  const sourceNames = ['Users', 'Networks', 'Devices'];
  const targetNames = ['Apps', 'Tunnels', 'BYOIP'];

  const allNodes = [
    { name: 'Users', value: 103600, color: ChartPalette.categorical(0) },
    { name: 'Networks', value: 84100, color: ChartPalette.categorical(1) },
    { name: 'Devices', value: 50800, color: ChartPalette.categorical(2) },
    { name: 'Apps', value: 122600, color: ChartPalette.categorical(3) },
    { name: 'Tunnels', value: 87800, color: ChartPalette.categorical(4) },
    { name: 'BYOIP', value: 29500, color: ChartPalette.categorical(5) },
  ];

  const allLinks = [
    { source: 0, target: 3, value: 80000 },
    { source: 0, target: 4, value: 20000 },
    { source: 0, target: 5, value: 3600 },
    { source: 1, target: 3, value: 30000 },
    { source: 1, target: 4, value: 50000 },
    { source: 1, target: 5, value: 4100 },
    { source: 2, target: 3, value: 12600 },
    { source: 2, target: 4, value: 17800 },
    { source: 2, target: 5, value: 20400 },
  ];

  let selectedSource = $state(null);
  let selectedTarget = $state(null);
  let lastClicked = $state(null);

  // Compute filtered nodes and links together (upstream useMemo port).
  const drillDown = $derived.by(() => {
    if (!selectedSource && !selectedTarget) {
      return { filteredNodes: allNodes, filteredLinks: allLinks };
    }

    let relevantLinks = allLinks;
    if (selectedSource && selectedTarget) {
      const sourceIdx = allNodes.findIndex((n) => n.name === selectedSource);
      const targetIdx = allNodes.findIndex((n) => n.name === selectedTarget);
      relevantLinks = allLinks.filter(
        (l) => l.source === sourceIdx && l.target === targetIdx,
      );
    } else if (selectedSource) {
      const sourceIdx = allNodes.findIndex((n) => n.name === selectedSource);
      relevantLinks = allLinks.filter((l) => l.source === sourceIdx);
    } else if (selectedTarget) {
      const targetIdx = allNodes.findIndex((n) => n.name === selectedTarget);
      relevantLinks = allLinks.filter((l) => l.target === targetIdx);
    }

    const involvedNodeIndices = new Set();
    for (const link of relevantLinks) {
      involvedNodeIndices.add(link.source);
      involvedNodeIndices.add(link.target);
    }

    const nodeValueMap = new Map();
    for (const link of relevantLinks) {
      const sourceName = allNodes[link.source]?.name;
      const targetName = allNodes[link.target]?.name;
      if (sourceName) {
        nodeValueMap.set(
          sourceName,
          (nodeValueMap.get(sourceName) ?? 0) + link.value,
        );
      }
      if (targetName) {
        nodeValueMap.set(
          targetName,
          (nodeValueMap.get(targetName) ?? 0) + link.value,
        );
      }
    }

    const nodes = allNodes
      .filter((_, idx) => involvedNodeIndices.has(idx))
      .map((node) => ({
        ...node,
        value: nodeValueMap.get(node.name) ?? node.value,
      }));

    const nodeIndexMap = new Map(nodes.map((n, idx) => [n.name, idx]));
    const links = relevantLinks.map((link) => ({
      ...link,
      source: nodeIndexMap.get(allNodes[link.source]?.name ?? '') ?? 0,
      target: nodeIndexMap.get(allNodes[link.target]?.name ?? '') ?? 0,
    }));

    return { filteredNodes: nodes, filteredLinks: links };
  });

  function handleNodeClick(node) {
    lastClicked = node.name;
    if (sourceNames.includes(node.name)) {
      selectedSource = selectedSource === node.name ? null : node.name;
    } else if (targetNames.includes(node.name)) {
      selectedTarget = selectedTarget === node.name ? null : node.name;
    }
  }

  function handleLinkClick(link) {
    lastClicked = 'link ' + link.source + ' → ' + link.target;
  }

  function resetFilters() {
    selectedSource = null;
    selectedTarget = null;
  }
</script>

<div class="flex w-full flex-col gap-2">
  <div class="flex items-center gap-2 text-sm text-kumo-subtle">
    <span>
      {selectedSource || selectedTarget
        ? `Showing: ${[selectedSource, selectedTarget].filter(Boolean).join(' → ')}`
        : 'Click a node to filter'}
    </span>
    {#if selectedSource || selectedTarget}
      <button
        type="button"
        class="text-kumo-brand hover:underline"
        onclick={resetFilters}
      >
        Reset
      </button>
    {/if}
  </div>
  <SankeyChart
    echarts={echarts}
    nodes={drillDown.filteredNodes}
    links={drillDown.filteredLinks}
    height={300}
    onNodeClick={handleNodeClick}
    isDarkMode={isDarkMode}
  />
</div>
