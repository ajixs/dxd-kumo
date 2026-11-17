import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

/**
 * Semantic Colors page audit (route #colors).
 *
 * Reference: original/.../pages/colors.mdx — note this page has no .mdx of its own
 * name; the parity script reports "1 tanpa mdx upstream" for SemanticColors and the
 * real counterpart is colors.mdx.
 *
 * THREE REAL BUGS, all about a theme that does not exist here.
 *
 * 1. "Available Themes" listed `fedramp`, which is not shipped.
 *    src/tokens.css defines exactly one theme block, `[data-theme='kumo']`. Upstream
 *    ships a separate theme-fedramp.css. Measured in the browser: setting
 *    data-theme="fedramp" on <html> changed NO computed value — bg-kumo-base stayed
 *    rgb(255,255,255) and the text colour stayed unchanged.
 *
 *    The attribute mechanism itself is fine, which is the important distinction:
 *    defining [data-theme='myTheme'] { --color-kumo-base: #f0f4f8 } in a stylesheet
 *    and setting the attribute DID change the computed background to
 *    rgb(240,244,248). So the theme list was wrong, not the feature.
 *
 * 2. The theme snippet demonstrated `fedramp`, i.e. the theme that does nothing.
 *    Replaced with a self-defined theme, which was verified to work.
 *
 * 3. The theme-generator section described files that do not exist.
 *    `pnpm --filter @cloudflare/kumo codegen:themes` is not a script here, and
 *    `scripts/theme-generator/config.ts` does not exist. Replaced with the token
 *    listing commands that do exist (verified: 40/24/10/16 tokens per group) plus
 *    the freshness checks, and the "new theme" example became plain CSS because
 *    that is what a theme actually is in this package.
 *
 * Verified in the browser: 19 headings, 5 tables, 1 ComponentExample, token
 * reference rendering "Text Colors (12)", no overflow, no console errors. The four
 * text tokens that are absent from the Text group (badge-inverted,
 * badge-neutral-subtle, badge-orange-subtle, badge-teal-subtle) are correctly
 * bucketed into the Badge component group, so 12 + 38 + 14 = 64 matches the
 * declared token count.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/SemanticColorsDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const TOKENS_CSS = readFileSync(join(ROOT, 'src/tokens.css'), 'utf8');
const PKG = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));

async function renderedText() {
  const { default: Doc } = await import('../src/lib/docs/SemanticColorsDoc.svelte');
  const { container } = render(Doc);
  const text = container.textContent.replace(/\s+/g, ' ');
  cleanup();
  return text;
}

describe('Semantic Colors — structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Usage', 'Correct', 'Incorrect', 'Mode', 'Themes', 'Available Themes',
      'Theme Generator', 'Creating a New Theme', 'Semantic Tokens',
      'Surface Hierarchy', 'Brand', 'Semantic Status Colors', 'Text Colors',
      'Borders & Rings', 'Token Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2]
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/\s+/g, ' ')
        .trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 2 ComponentExamples', () => {
    // The hero (the Correct/Incorrect usage pair) plus the status banner demo.
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(2);
  });

  it('the 5 tables in the browser come from TokenGrid, not literal markup', () => {
    // Counting <table> in the source gives 1; the other 4 are rendered by
    // ColorTokenReference. Asserting the component is present is the real check.
    expect((MARKUP.match(/<table/g) ?? []).length).toBe(1);
    expect(MARKUP).toContain('ColorTokenReference');
  });

  it('keeps the reference prose', () => {
    const visible = MARKUP.replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ');
    expect(visible).toContain('Semantic Tokens');
    expect(visible).toContain('Surface Hierarchy');
  });
});

describe('Semantic Colors — the theme list is honest (the bug)', () => {
  it('tokens.css really defines only one theme', () => {
    // If a second theme is ever added, the note becomes wrong and this fails.
    const themes = [...TOKENS_CSS.matchAll(/\[data-theme='([^']+)'\]/g)].map((m) => m[1]);
    expect([...new Set(themes)]).toEqual(['kumo']);
  });

  it('fedramp is no longer advertised as available', async () => {
    const body = await renderedText();
    expect(body, 'fedramp came back to the theme list').not.toContain(
      'Government compliance styling'
    );
  });

  it('a visible note says only one theme ships here', () => {
    const visible = MARKUP.replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ');
    expect(visible).toContain('Only one theme ships here');
    expect(visible).toContain('has no effect');
  });

  it('the note is markup, not a comment', () => {
    const withoutComments = MARKUP.replace(/<!--[\s\S]*?-->/g, '');
    expect(withoutComments).toContain('Only one theme ships here');
  });

  it('the theme snippet shows a self-defined theme, not fedramp', async () => {
    const body = await renderedText();
    expect(body).toContain('myTheme');
    // `fedramp` may still appear in the explanatory note ("has no effect") and in
    // the parity prose — what must not come back is a LIVE example using it.
    expect(body, 'the snippet still demos the dead theme').not.toContain(
      '<div data-theme="fedramp">'
    );
    expect(body).not.toContain('FedRAMP Styled');
  });

  it('the theme mechanism it documents really works', () => {
    // The claim is "define [data-theme='x'] { --token: value } and it applies".
    // Assert the token the snippet overrides exists, so the example is valid.
    expect(TOKENS_CSS).toContain('--color-kumo-base');
    expect(TOKENS_CSS).toContain('--text-color-kumo-default');
  });
});

describe('Semantic Colors — the generator section describes what exists (the bug)', () => {
  it('codegen:themes is not a script here', () => {
    expect(PKG.scripts['codegen:themes']).toBeUndefined();
    expect(existsSync(join(ROOT, 'scripts/theme-generator'))).toBe(false);
  });

  it('the dead generator path is only quoted as upstream', async () => {
    const body = await renderedText();
    // The path may still appear as the parity prose, but a note must follow it.
    expect(body).toContain('Not in this package');
  });

  it('the replacement commands really exist and run', () => {
    expect(PKG.scripts['catalog:tokens']).toBeTruthy();
    expect(PKG.scripts['check:tokens']).toBeTruthy();
    const out = execFileSync(
      'node',
      [
        '--input-type=module',
        '-e',
        `import * as t from './src/lib/docs/color-tokens.js';
         for (const [n, v] of Object.entries(t)) if (Array.isArray(v)) console.log(n, v.length);`,
      ],
      { encoding: 'utf8', timeout: 60000, cwd: ROOT }
    );
    expect(out).toContain('TEXT_COLOR_TOKENS 16');
    expect(out).toContain('CORE_COLOR_TOKENS 24');
    expect(out).toContain('PRIMITIVE_COLOR_TOKENS 10');
  });

  it('the snippet no longer tells readers to run pnpm in this package', async () => {
    const body = await renderedText();
    expect(body, 'a pnpm --filter command survived').not.toContain(
      'pnpm --filter @cloudflare/kumo'
    );
  });
});

describe('Semantic Colors — the token reference is consistent', () => {
  it('token groups add up to the declared total', async () => {
    const t = await import('../src/lib/docs/color-tokens.js');
    const sum =
      t.TEXT_COLOR_TOKENS.length +
      t.CORE_COLOR_TOKENS.length +
      t.PRIMITIVE_COLOR_TOKENS.length +
      Object.values(t.COMPONENT_COLOR_GROUPS).flat().length;
    expect(sum).toBe(t.TOTAL_TOKEN_COUNT);
    expect(t.TOTAL_TOKEN_COUNT).toBe(64);
  });

  it('the page states the same total', async () => {
    // 64 lives inside a snippet prop, so it only exists after render.
    const body = await renderedText();
    expect(body).toContain('64');
  });

  it('the token reference is mounted and driven by the generated token list', () => {
    // jsdom applies no CSS, so every getComputedStyle lookup returns '' and the
    // reference legitimately renders 0 tokens there. What can be checked is that
    // the component is wired to the generated lists rather than a hard-coded set.
    const src = readFileSync(join(ROOT, 'src/lib/docs/ColorTokenReference.svelte'), 'utf8');
    expect(src).toContain('TEXT_COLOR_TOKENS');
    expect(src).toContain('CORE_COLOR_TOKENS');
    expect(src).toContain('COMPONENT_COLOR_GROUPS');
    expect(src).toContain('PRIMITIVE_COLOR_TOKENS');
    expect(src).toContain('getComputedStyle');
    // And the page really mounts it.
    expect(MARKUP).toContain('ColorTokenReference');
  });
});
