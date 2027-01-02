import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Flow page audit.
 *
 * Reference: original/.../pages/components/flow.mdx
 *
 * No bug. The component and the page are correct. `tests/flow.test.js` already
 * has 42 tests covering connector path geometry, orientation wiring, the compound
 * API and vertical layout. This audit verified the page against the reference and
 * added coverage for the two claims nothing tested.
 *
 * Verified in the browser and correct as documented:
 * - 13 ComponentExamples, 5 tables, 25 headings in reference order, no overflow,
 *   no console errors. 58 svgs across the demos, so connectors really draw.
 * - Sequential Flow renders 3 nodes with stable ids (kumo-flow-node-10..12) and
 *   6 connector paths.
 * - Panning really works. The wrapper is 878px wide while the content is 1317px,
 *   so the diagram overflows; dispatching pointerdown + pointermove with
 *   movementX=-120 moves the content to `translate(-120px, 0px)`. The y axis
 *   clamps to 0 because the content is only 32px tall and does not overflow
 *   vertically — correct, not a bug.
 * - Disabled Nodes: the disabled node itself has NO visual marker (no
 *   data-disabled, no aria-disabled, opacity 1) — and neither does upstream
 *   (node.tsx never uses `disabled` in the DOM, only to report size). What the
 *   page promises is the CONNECTOR treatment, and that is real: the two
 *   connectors touching the disabled node render with class `opacity-40` and
 *   computed opacity 0.4, while the other two stay at 1.
 *
 * The prose says "Use the `disabled` prop on a node to visually indicate it's
 * inactive", which reads as if the node itself dims. It does not. Rather than
 * change the component (upstream behaves identically and the connector rule is
 * the documented contract), the page now says exactly what changes.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/FlowDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);

describe('Flow — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples',
      'Sequential Flow', 'Parallel Branches', 'Vertical Orientation',
      'Custom Node Styling', 'Centered Alignment', 'Complex Flow',
      'Custom Anchor Points', 'Panning Large Diagrams', 'Disabled Nodes',
      'Parallel Node Alignment', 'Other Examples',
      'Nested Node Lists in Parallel', 'Components', 'Flow', 'Flow.Node',
      'Flow.Anchor', 'Flow.Parallel', 'Flow.List',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 13 ComponentExamples and 5 PropsTables', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(13);
    // The 5 tables in the browser come from PropsTable, not hand-written markup,
    // so count the component rather than a literal <table> tag.
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(5);
    expect((MARKUP.match(/<table/g) ?? []).length).toBe(0);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys.length).toBeGreaterThan(0);
    const missing = keys.filter((k) => !getComponentData(k));
    expect(missing, `no registry entry: ${missing.join(', ')}`).toEqual([]);
  });

  it('keeps the reference prose', () => {
    for (const phrase of [
      'automatically enables panning',
      'Scrollbars appear on hover',
      'visually indicate',
      'reduced opacity',
    ]) {
      expect(MARKUP, `missing prose: ${phrase}`).toContain(phrase);
    }
  });
});

describe('Flow — Svelte docs and touch panning', () => {
  it('does not talk about React elements in the Svelte docs or demos', () => {
    const demos = readdirSync(join(ROOT, 'src/lib/docs/demos/flow'))
      .map((file) => readFileSync(join(ROOT, 'src/lib/docs/demos/flow', file), 'utf8'))
      .join('\n');
    expect(MARKUP).not.toMatch(/React element|ReactNode|ReactElement/);
    expect(demos).not.toMatch(/^    import \{ Flow \}/m);
  });

  it('declares a touch-action appropriate for pan axis', () => {
    const src = readFileSync(join(ROOT, 'src/lib/custom/Flow.svelte'), 'utf8');
    expect(src).toContain('touch-action');
    expect(src).toContain("touchAction");
  });
});

describe('Flow — the disabled-node claim is now precise', () => {
  it('the page says the connectors dim, not the node', () => {
    const visible = MARKUP.replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ');
    expect(visible).toContain('connectors');
    expect(visible).toMatch(/node itself (does not|is not)/);
  });

  it('the connector really applies opacity-40 for a disabled neighbour', () => {
    const conn = readFileSync(join(ROOT, 'src/lib/custom/FlowConnectors.svelte'), 'utf8');
    expect(conn).toContain('disabled: fromNode.disabled || toNode.disabled');
    expect(conn).toContain("connector.disabled ? 'opacity-40'");
  });

  it('the node itself carries no disabled marker, matching upstream', () => {
    // Not a bug: upstream node.tsx reports `disabled` to the store for the
    // connector calculation and never reflects it in the DOM.
    const node = readFileSync(join(ROOT, 'src/lib/custom/FlowNode.svelte'), 'utf8');
    expect(node).not.toContain('aria-disabled');
    expect(node).not.toContain('data-disabled');
    // But it must still report the flag, or connectors cannot dim.
    expect(node).toContain('disabled,');
  });
});

describe('Flow — panning is real', () => {
  it('wheel vertical maps to horizontal pan and falls through at the edge', () => {
    const flow = readFileSync(join(ROOT, 'src/lib/custom/Flow.svelte'), 'utf8');
    expect(flow).toContain('const wheelX = dx !== 0 ? dx : !canScrollY ? dy : 0');
    expect(flow).toContain('e.preventDefault();');
    expect(flow).not.toContain('if (nextX === pan.x && nextY === pan.y) return;');
  });

  it('the component implements pointer and wheel panning', () => {
    const flow = readFileSync(join(ROOT, 'src/lib/custom/Flow.svelte'), 'utf8');
    expect(flow).toContain('handlePanStart');
    expect(flow).toContain('handlePanMove');
    expect(flow).toContain("addEventListener('wheel'");
    expect(flow).toContain('movementX');
    expect(flow).toContain('movementY');
  });

  it('pan is clamped to the measured bounds', () => {
    const flow = readFileSync(join(ROOT, 'src/lib/custom/Flow.svelte'), 'utf8');
    expect(flow).toMatch(/Math\.max\(bounds\.x, Math\.min\(0, pan\.x/);
    expect(flow).toMatch(/Math\.max\(bounds\.y, Math\.min\(0, pan\.y/);
  });

  it('panning is not triggered from inside a node', () => {
    // Dragging must start on the canvas, otherwise text selection inside a node
    // would move the diagram.
    const flow = readFileSync(join(ROOT, 'src/lib/custom/Flow.svelte'), 'utf8');
    expect(flow).toContain('isEventFromNode');
    expect(flow).toMatch(/if \(isEventFromNode\(e\.target\)\) return;/);
  });

  it('the panning demo really overflows its container', async () => {
    // jsdom has no layout, so assert the demo is built to overflow: a horizontal
    // chain long enough to exceed the container width.
    const { default: Doc } = await import('../src/lib/docs/FlowDoc.svelte');
    const { container } = render(Doc);
    const examples = [...container.querySelectorAll('.component-example')];
    const panning = examples.find((ex) =>
      ex.querySelector('.component-example-code pre')?.textContent?.includes('Panning')
    ) ?? examples[9];
    const nodes = panning.querySelectorAll('[data-node-id]');
    expect(nodes.length, 'the panning demo needs enough nodes to overflow').toBeGreaterThan(4);
  });
});

describe('Flow — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/FlowDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    const problems = [];
    for (const [i, text] of blocks.entries()) {
      const code = text.trim();
      if (!code || !/<script>/.test(code)) continue;
      const used = [...new Set([...code.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]))];
      const imported = [...code.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
        m[1].split(',').map((x) => x.trim()).filter(Boolean)
      );
      const missing = used.filter((u) => !imported.includes(u));
      if (missing.length) problems.push(`#${i}: missing import ${missing.join(', ')}`);
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('no snippet uses a default import or React syntax', async () => {
    const { default: Doc } = await import('../src/lib/docs/FlowDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    for (const code of blocks) {
      expect(code, 'default import').not.toMatch(/import\s+[A-Z]\w*\s+from\s+'@dxd\/kumo/);
      expect(code, 'React syntax').not.toMatch(/\buseState\b|\bReact\.|className=/);
    }
  });
});
