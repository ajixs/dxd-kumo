import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/svelte';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/**
 * "Copy the snippet and it just works" has two halves, and this file checks the
 * one that was missing.
 *
 * `tests/doc-snippet-paste.test.js` renders the generated fixtures — that proves
 * the fixtures run. But the fixtures are extracted from the doc's `<script>`
 * source consts, while what a reader copies is the *evaluated* template shown on
 * the page. Those two can drift: a const containing `${sharedSnippet}` shows the
 * expanded text on screen but the generator stores the raw source. Nothing
 * checked that the text on screen is the text that gets tested.
 *
 * So: render each audited page, read the code panels exactly as displayed, and
 * assert every one of them is present verbatim in the fixture set. If they ever
 * diverge, the fixtures stop representing what the docs actually show.
 */
afterEach(cleanup);

/** Docs covered by `scripts/gen-pasted-snippets.mjs`. Keep in sync. */
const TARGETS = [
  'ButtonGroupDoc.svelte',
  'CheckboxDoc.svelte',
  'ClipboardTextDoc.svelte',
  'CodeHighlightedDoc.svelte',
  'CollapsibleDoc.svelte',
  'CommandPaletteDoc.svelte',
  'DatePickerDoc.svelte',
];

const FIXTURES = readdirSync('tests/fixtures/pasted')
  .filter((f) => f.endsWith('.svelte'))
  .map((f) => readFileSync(join('tests/fixtures/pasted', f), 'utf8').trimEnd());

/**
 * Code panels exactly as a reader sees them. `ComponentExample` renders its own
 * `Snippet` internally, so the same block can appear twice; dedupe.
 */
function displayedCode(container) {
  const out = [];
  for (const node of container.querySelectorAll('.component-example-code pre, .snippet-block')) {
    const pre = node.tagName === 'PRE' ? node : (node.querySelector('pre') ?? node);
    const text = (pre.textContent ?? '').trim();
    if (text && !out.includes(text)) out.push(text);
  }
  return out;
}

describe('what the docs display is what the tests paste', () => {
  it.each(TARGETS)('%s: every displayed block exists as a fixture', async (doc) => {
    const mod = await import(`../src/lib/docs/${doc}`);
    const { container } = render(mod.default);
    const blocks = displayedCode(container);
    expect(blocks.length, `${doc} displayed no code blocks`).toBeGreaterThan(0);

    const missing = [];
    for (const block of blocks) {
      // Installation snippets are single import lines; nothing to paste and run.
      if (!block.includes('<script>')) continue;
      if (!FIXTURES.some((f) => f.trimEnd() === block)) missing.push(block.split('\n')[0]);
    }
    expect(
      missing,
      `${doc}: displayed but not in tests/fixtures/pasted — run \`npm run catalog:snippets\``
    ).toEqual([]);
  });

  it('DatePicker: all 11 pasteable blocks are covered', async () => {
    // Guards against the check silently passing on an empty selection. The 10
    // ComponentExample snippets now come from the live demo files, and
    // fullPopoverCode is a distinct Snippet-only block.
    const mod = await import('../src/lib/docs/DatePickerDoc.svelte');
    const { container } = render(mod.default);
    const pasteable = displayedCode(container).filter((b) => b.includes('<script>'));
    expect(pasteable.length).toBe(11);
  });
});
