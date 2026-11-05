import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * The docs snippet surfaces are styled by three cooperating files:
 *   Snippet.svelte          – owns the highlighted/plain code frame
 *   ComponentExample.svelte – makes the demo code block flush with the preview
 *   CodeHighlighted.svelte  – a component that intentionally resets Shiki frames
 *
 * CodeHighlighted ships global (`:global`) resets with `!important`. When the
 * docs Snippet reuses the same `.kumo-shiki` wrapper class, those resets leak
 * in and strip the SNIPPET border entirely — the code block then renders with
 * no frame at all, while the live site keeps a 1px hairline frame.
 *
 * jsdom has no cascade engine, so these are asserted against the source text.
 */
const snippet = readFileSync(
  resolve(process.cwd(), 'src/lib/docs/Snippet.svelte'),
  'utf8',
);
const example = readFileSync(
  resolve(process.cwd(), 'src/lib/docs/ComponentExample.svelte'),
  'utf8',
);

describe('docs snippet frame parity', () => {
  it('does not reuse the kumo-shiki wrapper class that CodeHighlighted resets', () => {
    const wrapperClasses = [...snippet.matchAll(/class="([^"]*shiki[^"]*)"/g)].map(
      (m) => m[1],
    );
    expect(wrapperClasses.length).toBeGreaterThan(0);
    for (const cls of wrapperClasses) {
      expect(cls.split(/\s+/)).not.toContain('kumo-shiki');
    }
  });

  it('keeps a hairline border on the highlighted and plain code frames', () => {
    expect(snippet).toMatch(/pre\.shiki\)[\s\S]{0,400}?border:\s*1px solid var\(--color-kumo-hairline\)/);
    expect(snippet).toMatch(/\.snippet-pre\s*\{[\s\S]{0,400}?border:\s*1px solid var\(--color-kumo-hairline\)/);
  });

  it('leaves the highlighted frame background to the Shiki theme', () => {
    const sharedRule = snippet.match(
      /\.snippet-block :global\(pre\.shiki\),\s*\n\s*\.snippet-pre \{([\s\S]*?)\n  \}/,
    );
    expect(sharedRule).not.toBeNull();
    // A stylesheet background would fight Shiki's inline light/dark token bg.
    expect(sharedRule[1]).not.toContain('background');
  });

  it('flushes the demo code block against the preview box', () => {
    expect(example).toContain('pre.shiki');
    expect(example).toMatch(/border-top:\s*0/);
    expect(example).toMatch(/border-radius:\s*0 0 0\.5rem 0\.5rem/);
  });

  it('draws all four preview borders, like the live site', () => {
    const preview = example.match(/\.component-preview \{([\s\S]*?)\n  \}/);
    expect(preview).not.toBeNull();
    expect(preview[1]).toMatch(/border:\s*1px solid var\(--color-kumo-hairline\)/);
    expect(preview[1]).not.toMatch(/border-bottom:\s*0/);
  });
});
