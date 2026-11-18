import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { hasUpstream, hasOriginal } from './upstream.js';

/**
 * Figma Resources page audit.
 *
 * Reference: original/.../pages/figma.mdx
 *
 * NOTHING ON THIS PAGE CAN BE RUN FROM THIS PACKAGE, and it never said so.
 *
 * Measured against this repo:
 *   packages/kumo-figma/           -> no packages/ directory at all
 *   kumo-figma package             -> not in node_modules
 *   figma:sync script              -> not in package.json
 *   component-registry.json        -> does not exist (only component-registry.js)
 *   .env.example for the plugin    -> does not exist
 *   pnpm workspace                 -> this is not a pnpm workspace
 *
 * Every command on the page begins `pnpm --filter @cloudflare/kumo-figma`, a
 * workspace that does not exist here, so a reader would run six failing commands
 * before working it out.
 *
 * The page is kept verbatim for parity — it is genuinely useful to someone who
 * also works in the upstream monorepo — but it now opens with a banner saying the
 * page does not apply, naming what is missing, and pointing at what this package
 * DOES offer for design tooling: the 64 tokens in src/tokens.css and the generated
 * src/lib/docs/color-tokens.js.
 *
 * Verified in the browser: the banner renders above the first h2, 10 h2 sections,
 * 2 tables, 0 ComponentExamples, no overflow, no console errors.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/FigmaDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const PKG = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));

const visibleText = () =>
  MARKUP.replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();

describe('Figma — structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Kumo Figma Plugin', 'Local Development Setup', '1. Build the Plugin',
      '2. Import the Plugin in Figma', '3. Run the Plugin', '4. Use the Plugin UI',
      'Environment Variables', 'Setup', 'Required Variables', 'Token Sync',
      'Run Token Sync', 'What Gets Generated', '1. Figma Variables (Token Sync)',
      '2. Figma Components (Plugin)', 'Currently Generated Components (30+)',
      'Destructive Sync', 'Complete Workflow', 'Plugin Architecture',
      'Adding a New Component Generator', 'Troubleshooting',
      '"kumo-colors collection not found"', '"Variable not found: color-primary"',
      '"Font not found"', 'Plugin not appearing in menu', 'Related',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('is a prose page with 2 tables and no ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(0);
    expect((MARKUP.match(/<table/g) ?? []).length).toBe(2);
  });

  it('keeps the reference prose', () => {
    const body = visibleText();
    for (const phrase of [
      'generates production-quality Figma components',
      'keeps design and code in sync',
      'reads from',
      'semantic color variable bindings',
    ]) {
      expect(body, `missing prose: ${phrase}`).toContain(phrase);
    }
  });
});

describe('Figma — the premise of the page is false here, and that is stated', () => {
  it('none of what the page needs exists in this repo', () => {
    // If any of this appears, the banner becomes wrong and this test fails.
    expect(existsSync(join(ROOT, 'packages')), 'a packages/ directory appeared').toBe(false);
    expect(existsSync(join(ROOT, 'packages/kumo-figma'))).toBe(false);
    expect(PKG.scripts['figma:sync'], 'figma:sync now exists').toBeUndefined();
    expect(existsSync(join(ROOT, 'component-registry.json'))).toBe(false);
    expect(existsSync(join(ROOT, 'pnpm-workspace.yaml'))).toBe(false);
    const modules = readdirSync(join(ROOT, 'node_modules'));
    expect(modules.some((m) => m.includes('kumo-figma')), 'kumo-figma is installed').toBe(false);
  });

  it('the page opens with a banner saying it does not apply', () => {
    // Every assertion here reads MARKUP WITH COMMENTS STRIPPED. The first version
    // of this test matched the raw markup, and the explanatory HTML comment above
    // the banner contains the same sentence — so deleting the banner left the
    // test green. Same trap as the Breadcrumbs focus test and the Code lang note.
    const body = visibleText();
    expect(body).toContain('does not apply to this package');
    expect(body).toContain('not part of');
    expect(body).toContain('packages/kumo-figma');
  });

  it('the banner comes before the first section', () => {
    const withoutComments = MARKUP.replace(/<!--[\s\S]*?-->/g, '');
    const bannerAt = withoutComments.indexOf('does not apply to this package');
    const firstH2 = withoutComments.indexOf('<h2>');
    expect(bannerAt, 'no banner in visible markup').toBeGreaterThan(-1);
    expect(firstH2).toBeGreaterThan(-1);
    expect(bannerAt, 'the banner sits below the content it warns about').toBeLessThan(firstH2);
  });

  it('the banner is visible markup, not a comment', () => {
    const withoutComments = MARKUP.replace(/<!--[\s\S]*?-->/g, '');
    expect(withoutComments).toContain('does not apply to this package');
    // And it must be an element, not bare text.
    expect(withoutComments).toMatch(/<div[^>]*>[\s\S]*?does not apply to this package/);
  });

  it('it names what is missing rather than only saying "not available"', () => {
    const body = visibleText();
    expect(body).toContain('figma:sync');
    expect(body).toContain('component-registry.json');
    expect(body).toContain('packages/');
  });

  it('it points at what this package does offer for design tooling', () => {
    const body = visibleText();
    expect(body).toContain('src/tokens.css');
    expect(body).toContain('color-tokens.js');
    expect(body).toContain('catalog:tokens');
    // And those really exist.
    expect(existsSync(join(ROOT, 'src/tokens.css'))).toBe(true);
    expect(existsSync(join(ROOT, 'src/lib/docs/color-tokens.js'))).toBe(true);
    expect(PKG.scripts['catalog:tokens']).toBeTruthy();
  });

  it('the rendered page carries the banner', async () => {
    const { default: Doc } = await import('../src/lib/docs/FigmaDoc.svelte');
    const { container } = render(Doc);
    const text = container.textContent.replace(/\s+/g, ' ');
    expect(text).toContain('does not apply to this package');
    expect(container.querySelector('h1').textContent.trim()).toBe('Figma Resources');
  });

  it.skipIf(!hasOriginal)('the upstream plugin really does exist, so the page is not nonsense', () => {
    // The page documents something real — just not something in this package.
    expect(hasUpstream('packages/kumo-figma'), 'upstream kumo-figma is gone; revisit the banner').toBe(true);
  });
});
