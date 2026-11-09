import { cleanup, render } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import SankeyChart, {
  buildSankeyOptions,
  createSankeyClickHandler,
  escapeRichText,
  sanitizeColor,
} from '../src/lib/custom/SankeyChart.svelte';

// Mock ECharts instance (same shape as upstream tests).
const createMockChart = () => ({
  setOption: vi.fn(),
  on: vi.fn(),
  off: vi.fn(),
  resize: vi.fn(),
  dispose: vi.fn(),
});

const createMockEcharts = (mockChart = createMockChart()) => ({
  init: vi.fn(() => mockChart),
});

afterEach(cleanup);

const baseNodes = [
  { name: 'Source A', value: 100 },
  { name: 'Source B', value: 50 },
  { name: 'Target X', value: 80 },
  { name: 'Target Y', value: 70 },
];

const baseLinks = [
  { source: 0, target: 2, value: 60 },
  { source: 0, target: 3, value: 40 },
  { source: 1, target: 2, value: 20 },
  { source: 1, target: 3, value: 30 },
];

// Grabs the option object handed to the mock chart instance's setOption.
const optionsOf = (mockChart) => mockChart.setOption.mock.calls[0][0];

// Grabs the click handler registered on the mock chart instance.
const clickHandlerOf = (mockChart) =>
  mockChart.on.mock.calls.find((call) => call[0] === 'click')?.[1];

describe('SankeyChart', () => {
  describe('rendering', () => {
    it('renders without crashing with minimal props', () => {
      const mockEcharts = createMockEcharts();
      const { container } = render(SankeyChart, {
        props: { echarts: mockEcharts, nodes: baseNodes, links: baseLinks },
      });
      expect(container.firstChild).toBeTruthy();
      expect(mockEcharts.init).toHaveBeenCalled();
    });

    it('applies custom height', () => {
      const mockEcharts = createMockEcharts();
      const { container } = render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: baseNodes,
          links: baseLinks,
          height: 500,
        },
      });
      const div = container.firstChild;
      expect(div.style.height).toBe('500px');
    });

    it('applies custom className', () => {
      const mockEcharts = createMockEcharts();
      const { container } = render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: baseNodes,
          links: baseLinks,
          className: 'custom-class',
        },
      });
      // className is passed to the inner Chart component, not the wrapper div
      const chartDiv = container.querySelector('.custom-class');
      expect(chartDiv).toBeTruthy();
    });

    it('handles empty nodes array', () => {
      const mockEcharts = createMockEcharts();
      const { container } = render(SankeyChart, {
        props: { echarts: mockEcharts, nodes: [], links: [] },
      });
      expect(container.firstChild).toBeTruthy();
    });
  });

  describe('ECharts options', () => {
    it('passes correct series type to ECharts', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);

      render(SankeyChart, {
        props: { echarts: mockEcharts, nodes: baseNodes, links: baseLinks },
      });

      expect(mockChart.setOption).toHaveBeenCalled();
      const options = optionsOf(mockChart);
      expect(options.series[0].type).toBe('sankey');
    });

    it('maps node indices to names in links', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);

      render(SankeyChart, {
        props: { echarts: mockEcharts, nodes: baseNodes, links: baseLinks },
      });

      const options = optionsOf(mockChart);
      const echartsLinks = options.series[0].links;

      expect(echartsLinks[0].source).toBe('Source A');
      expect(echartsLinks[0].target).toBe('Target X');
      expect(echartsLinks[0].value).toBe(60);
    });

    it('applies defaultNodeColor when node has no explicit color', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: [{ name: 'Node' }],
          links: [],
          defaultNodeColor: '#ff0000',
        },
      });

      const options = optionsOf(mockChart);
      expect(options.series[0].data[0].itemStyle.color).toBe('#ff0000');
    });

    it('uses node.color over defaultNodeColor', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: [{ name: 'Node', color: '#00ff00' }],
          links: [],
          defaultNodeColor: '#ff0000',
        },
      });

      const options = optionsOf(mockChart);
      expect(options.series[0].data[0].itemStyle.color).toBe('#00ff00');
    });

    it('disables tooltip when showTooltip is false', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: baseNodes,
          links: baseLinks,
          showTooltip: false,
        },
      });

      const options = optionsOf(mockChart);
      expect(options.tooltip).toBeUndefined();
    });

    it('applies nodeWidth and nodePadding', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: baseNodes,
          links: baseLinks,
          nodeWidth: 20,
          nodePadding: 15,
        },
      });

      const options = optionsOf(mockChart);
      expect(options.series[0].nodeWidth).toBe(20);
      expect(options.series[0].nodeGap).toBe(15);
    });

    it('uses gray link color when linkColor is gray', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: baseNodes,
          links: baseLinks,
          linkColor: 'gray',
        },
      });

      const options = optionsOf(mockChart);
      expect(options.series[0].lineStyle.color).toBe('#d1d5db');
      expect(options.series[0].lineStyle.opacity).toBe(0.4);
    });

    it('uses gradient link color when linkColor is gradient', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: baseNodes,
          links: baseLinks,
          linkColor: 'gradient',
          linkOpacity: 0.7,
        },
      });

      const options = optionsOf(mockChart);
      expect(options.series[0].lineStyle.color).toBe('source');
      expect(options.series[0].lineStyle.opacity).toBe(0.7);
    });
  });

  describe('click handlers', () => {
    it('registers click event handler when onNodeClick is provided', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);
      const onNodeClick = vi.fn();

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: baseNodes,
          links: baseLinks,
          onNodeClick,
        },
      });

      expect(mockChart.on).toHaveBeenCalledWith('click', expect.any(Function));
    });

    it('onNodeClick receives correct node data with all original properties', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);
      const onNodeClick = vi.fn();

      const nodesWithExtras = [
        {
          name: 'Node A',
          id: 'node-a',
          value: 100,
          isDrillable: true,
          childCount: 5,
        },
        { name: 'Node B' },
      ];

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: nodesWithExtras,
          links: [],
          onNodeClick,
        },
      });

      const clickHandler = clickHandlerOf(mockChart);
      clickHandler({ dataType: 'node', name: 'Node A' });

      expect(onNodeClick).toHaveBeenCalledWith({
        name: 'Node A',
        id: 'node-a',
        value: 100,
        isDrillable: true,
        childCount: 5,
      });
    });

    it('onLinkClick receives correct link data with original properties preserved', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);
      const onLinkClick = vi.fn();

      const linksWithExtras = [
        { source: 0, target: 1, value: 100, id: 'link-1', isDrillable: true },
      ];

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: [{ name: 'A' }, { name: 'B' }],
          links: linksWithExtras,
          onLinkClick,
        },
      });

      const clickHandler = clickHandlerOf(mockChart);
      clickHandler({
        dataType: 'edge',
        data: { source: 'A', target: 'B' },
        value: 100,
      });

      expect(onLinkClick).toHaveBeenCalledWith(
        expect.objectContaining({
          source: 0,
          target: 1,
          value: 100,
          id: 'link-1',
          isDrillable: true,
        }),
      );
    });

    it('does not call onLinkClick when source node not found', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);
      const onLinkClick = vi.fn();

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: [{ name: 'A' }, { name: 'B' }],
          links: [{ source: 0, target: 1, value: 100 }],
          onLinkClick,
        },
      });

      const clickHandler = clickHandlerOf(mockChart);
      clickHandler({
        dataType: 'edge',
        data: { source: 'Unknown', target: 'B' },
        value: 100,
      });

      expect(onLinkClick).not.toHaveBeenCalled();
    });

    it('does not call handlers when not provided', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: baseNodes,
          links: baseLinks,
        },
      });

      const clickHandler = clickHandlerOf(mockChart);

      // Should not throw when clicking without handlers
      expect(() => {
        clickHandler({ dataType: 'node', name: 'Source A' });
        clickHandler({
          dataType: 'edge',
          data: { source: 'Source A', target: 'Target X' },
          value: 60,
        });
      }).not.toThrow();
    });
  });

  describe('formatValue', () => {
    it('uses default toLocaleString formatter', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: [{ name: 'Node', value: 1234567 }],
          links: [],
          showNodeValues: true,
        },
      });

      const options = optionsOf(mockChart);
      const formatter = options.series[0].label.formatter;

      // Call the formatter with a node that has a value
      const result = formatter({ name: 'Node' });
      expect(result).toContain('1,234,567');
    });

    it('uses custom formatValue function', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);
      const customFormatter = (value) => `$${value}`;

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: [{ name: 'Node', value: 100 }],
          links: [],
          showNodeValues: true,
          formatValue: customFormatter,
        },
      });

      const options = optionsOf(mockChart);
      const formatter = options.series[0].label.formatter;

      const result = formatter({ name: 'Node' });
      expect(result).toContain('$100');
    });
  });

  describe('tooltipFormatter', () => {
    it('calls custom tooltipFormatter for node tooltips', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);
      const customTooltip = vi.fn(() => '<div>Custom</div>');

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: [{ name: 'Node', value: 100 }],
          links: [],
          tooltipFormatter: customTooltip,
        },
      });

      const options = optionsOf(mockChart);
      // EChart's prepareChartOptions renames dangerousHtmlFormatter -> formatter
      const formatter = options.tooltip.formatter;

      formatter({ dataType: 'node', name: 'Node', color: '#000' });

      expect(customTooltip).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'node',
          name: 'Node',
        }),
      );
    });

    it('calls custom tooltipFormatter for link tooltips', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);
      const customTooltip = vi.fn(() => '<div>Custom</div>');

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: [{ name: 'A' }, { name: 'B' }],
          links: [{ source: 0, target: 1, value: 50 }],
          tooltipFormatter: customTooltip,
        },
      });

      const options = optionsOf(mockChart);
      const formatter = options.tooltip.formatter;

      formatter({
        dataType: 'edge',
        data: { source: 'A', target: 'B', value: 50 },
      });

      expect(customTooltip).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'link',
          name: 'A → B',
          link: { source: 'A', target: 'B', value: 50 },
        }),
      );
    });
  });

  describe('left and right layout props', () => {
    it('does not include left/right in series config when omitted', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: baseNodes,
          links: baseLinks,
        },
      });

      const options = optionsOf(mockChart);
      expect(options.series[0]).not.toHaveProperty('left');
      expect(options.series[0]).not.toHaveProperty('right');
    });

    it('includes left: 0 and right: 0 when passed as numbers', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: baseNodes,
          links: baseLinks,
          left: 0,
          right: 0,
        },
      });

      const options = optionsOf(mockChart);
      expect(options.series[0].left).toBe(0);
      expect(options.series[0].right).toBe(0);
    });

    it('forwards string percentage values correctly', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: baseNodes,
          links: baseLinks,
          left: '10%',
          right: '15%',
        },
      });

      const options = optionsOf(mockChart);
      expect(options.series[0].left).toBe('10%');
      expect(options.series[0].right).toBe('15%');
    });

    it('forwards pixel number values correctly', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: baseNodes,
          links: baseLinks,
          left: 20,
          right: 30,
        },
      });

      const options = optionsOf(mockChart);
      expect(options.series[0].left).toBe(20);
      expect(options.series[0].right).toBe(30);
    });
  });

  describe('dark mode', () => {
    it('initializes ECharts with dark theme when isDarkMode is true', () => {
      const mockChart = createMockChart();
      const mockEcharts = createMockEcharts(mockChart);

      render(SankeyChart, {
        props: {
          echarts: mockEcharts,
          nodes: baseNodes,
          links: baseLinks,
          isDarkMode: true,
        },
      });

      expect(mockEcharts.init).toHaveBeenCalledWith(
        expect.anything(),
        'dark',
      );
    });
  });
});

describe('security utilities', () => {
  const tooltipOptions = (nodes, links = [], extra = {}) =>
    buildSankeyOptions({
      nodes,
      links,
      enableTooltip: true,
      nodeWidth: 8,
      nodePadding: 10,
      defaultNodeColor: undefined,
      left: undefined,
      right: undefined,
      isDarkMode: false,
      linkColor: 'gradient',
      linkOpacity: 0.5,
      shouldShowValues: nodes.some((n) => n.value !== undefined),
      isInlineLayout: false,
      formatValue: (v) => v.toLocaleString(),
      tooltipFormatter: undefined,
      ...extra,
    });

  describe('escapeHtml (via tooltip)', () => {
    it('escapes HTML special characters in node names', () => {
      const xss = '<script>alert("xss")</script>';
      const options = tooltipOptions([{ name: xss }], []);
      const formatter = options.tooltip.dangerousHtmlFormatter;

      const result = formatter({ dataType: 'node', name: xss, color: '#000' });

      expect(result).not.toContain('<script>');
      expect(result).toContain('&lt;script&gt;');
    });
  });

  describe('sanitizeColor (via tooltip)', () => {
    it('accepts valid hex colors', () => {
      const options = tooltipOptions([{ name: 'Node', color: '#ff0000' }], []);
      const formatter = options.tooltip.dangerousHtmlFormatter;

      const result = formatter({
        dataType: 'node',
        name: 'Node',
        color: '#ff0000',
      });

      expect(result).toContain('#ff0000');
    });

    it('rejects invalid color values and uses fallback', () => {
      const options = tooltipOptions(
        [{ name: 'Node', color: 'javascript:alert(1)' }],
        [],
      );
      const formatter = options.tooltip.dangerousHtmlFormatter;

      const result = formatter({ dataType: 'node', name: 'Node' });

      // Should use fallback color #666, not the malicious value
      expect(result).toContain('#666');
      expect(result).not.toContain('javascript:');
    });
  });

  it('escapeRichText escapes ECharts rich text metacharacters', () => {
    expect(escapeRichText('a{b|c}d')).toBe('a\\{b\\|c\\}d');
  });

  it('sanitizeColor direct unit checks', () => {
    expect(sanitizeColor('#abc')).toBe('#abc');
    expect(sanitizeColor('rgb(1, 2, 3)')).toBe('rgb(1, 2, 3)');
    expect(sanitizeColor('hsla(10, 20%, 30%, 0.5)')).toBe(
      'hsla(10, 20%, 30%, 0.5)',
    );
    expect(sanitizeColor('tomato')).toBe('tomato');
    expect(sanitizeColor('javascript:alert(1)')).toBe('#666');
    expect(sanitizeColor('')).toBe('#666');
    expect(sanitizeColor(undefined)).toBe('#666');
  });

  describe('nodeLabelLayout', () => {
    const labelOptions = (extra = {}) =>
      buildSankeyOptions({
        nodes: [{ name: 'Node A', value: 100 }],
        links: [],
        enableTooltip: true,
        nodeWidth: 8,
        nodePadding: 10,
        defaultNodeColor: undefined,
        left: undefined,
        right: undefined,
        isDarkMode: false,
        linkColor: 'gradient',
        linkOpacity: 0.5,
        shouldShowValues: true,
        isInlineLayout: false,
        formatValue: (v) => v.toLocaleString(),
        tooltipFormatter: undefined,
        ...extra,
      });

    it('uses stacked layout by default (value above name)', () => {
      const options = labelOptions();
      const formatter = options.series[0].label.formatter;

      const result = formatter({ name: 'Node A' });
      // Stacked layout: value\nname (newline between)
      expect(result).toContain('\n');
      expect(result).toMatch(/\{value\|.*\}\n\{name\|.*\}/);
    });

    it('uses inline layout when nodeLabelLayout is inline', () => {
      const options = labelOptions({ isInlineLayout: true });
      const formatter = options.series[0].label.formatter;

      const result = formatter({ name: 'Node A' });
      // Inline layout: name value (space between, no newline)
      expect(result).not.toContain('\n');
      expect(result).toMatch(/\{name\|.*\} \{value\|.*\}/);
    });

    it('sets lineHeight for stacked layout', () => {
      const options = labelOptions();
      expect(options.series[0].label.rich.value.lineHeight).toBe(16);
    });

    it('does not set lineHeight for inline layout', () => {
      const options = labelOptions({ isInlineLayout: true });
      expect(options.series[0].label.rich.value.lineHeight).toBeUndefined();
    });

    it('omits label formatter and rich when no values should be shown', () => {
      const options = labelOptions({
        nodes: [{ name: 'Node A' }],
        shouldShowValues: false,
      });
      expect(options.series[0].label.formatter).toBeUndefined();
      expect(options.series[0].label.rich).toBeUndefined();
    });
  });

  describe('auto-assigned node colors', () => {
    it('uses auto-assigned colors in link tooltips when nodes have no explicit color', () => {
      const options = tooltipOptions(
        [
          { name: 'Source' }, // No explicit color
          { name: 'Target' }, // No explicit color
        ],
        [{ source: 0, target: 1, value: 50 }],
      );
      const formatter = options.tooltip.dangerousHtmlFormatter;

      // Simulate link tooltip
      const result = formatter({
        dataType: 'edge',
        data: { source: 'Source', target: 'Target', value: 50 },
      });

      // Should NOT contain the fallback gray color #666
      // Should contain auto-assigned categorical colors
      expect(result).not.toContain('#666');
    });

    it('assigns consistent colors to nodes without explicit colors', () => {
      const options = tooltipOptions([
        { name: 'Node A' }, // No color - gets categorical(0)
        { name: 'Node B' }, // No color - gets categorical(1)
        { name: 'Node C', color: '#custom' }, // Explicit color
      ]);
      const nodeData = options.series[0].data;

      // First two nodes should have auto-assigned colors (not undefined)
      expect(nodeData[0].itemStyle.color).toBeDefined();
      expect(nodeData[1].itemStyle.color).toBeDefined();
      // Third node should have explicit color
      expect(nodeData[2].itemStyle.color).toBe('#custom');
      // Auto-assigned colors should be different
      expect(nodeData[0].itemStyle.color).not.toBe(
        nodeData[1].itemStyle.color,
      );
    });

    it('dark mode uses dark categorical palette for auto-assigned colors', () => {
      const options = tooltipOptions([{ name: 'Node' }], [], {
        isDarkMode: true,
      });
      // categorical(0) is identical in both modes, so use index 1 (Yellow differs)
      const options2 = tooltipOptions(
        [{ name: 'Node' }, { name: 'Node 2' }],
        [],
        { isDarkMode: true },
      );
      expect(options.series[0].data[0].itemStyle.color).toBe('#4290F0');
      expect(options2.series[0].data[1].itemStyle.color).toBe('#EEB720');
    });
  });

  describe('click handler unit behavior (createSankeyClickHandler)', () => {
    const nodes = [{ name: 'A' }, { name: 'B' }];
    const links = [
      { source: 0, target: 1, value: 100, id: 'link-1', isDrillable: true },
    ];

    it('resolves array values on edge clicks to the first number', () => {
      const onLinkClick = vi.fn();
      const handler = createSankeyClickHandler(nodes, links, null, onLinkClick);

      handler({
        dataType: 'edge',
        data: { source: 'A', target: 'B' },
        value: [123, 456],
      });

      expect(onLinkClick).toHaveBeenCalledWith(
        expect.objectContaining({ source: 0, target: 1, value: 123 }),
      );
    });

    it('falls back to 0 when value is missing', () => {
      const onLinkClick = vi.fn();
      const handler = createSankeyClickHandler(nodes, links, null, onLinkClick);

      handler({ dataType: 'edge', data: { source: 'A', target: 'B' } });

      expect(onLinkClick).toHaveBeenCalledWith(
        expect.objectContaining({ value: 0 }),
      );
    });

    it('does not call onNodeClick for unknown node names (still forwards event name)', () => {
      const onNodeClick = vi.fn();
      const handler = createSankeyClickHandler(
        [{ name: 'A' }],
        [],
        onNodeClick,
        null,
      );

      handler({ dataType: 'node', name: 'Ghost' });

      expect(onNodeClick).toHaveBeenCalledWith({ name: 'Ghost' });
    });
  });
});
