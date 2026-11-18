import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { upstreamPath, hasOriginal } from './upstream.js';

/**
 * Page titles: why three h1s do not match upstream letter-for-letter.
 *
 * Upstream renders `<h1>{frontmatter.title}</h1>` (DocLayout.astro:67), and three
 * component pages title themselves with the component identifier rather than
 * words:
 *
 *   cloudflare-logo.mdx  -> "CloudflareLogo"
 *   command-palette.mdx  -> "CommandPalette"
 *   date-picker.mdx      -> "DatePicker"
 *
 * Upstream is inconsistent about this. `blocks/page-header` is titled
 * "Page Header" and `blocks/resource-list` "Resource List", and every other
 * component page is a single word so the question does not arise.
 *
 * This port spaces all six ("Cloudflare logo", "Command Palette", "Date Picker",
 * "Code Highlighted", "Input Area", "Input Group") because every other
 * multi-word page here is spaced, and a heading that reads "DatePicker" is a
 * code identifier, not a title. Three of the six were found by the global guard
 * in this file rather than by reading — the port had spaced half and not the
 * other half, which is worse than either choice made consistently. The page-parity contract
 * in AGENTS.md covers `<h2>`/`<h3>`/`<h4>` — not `<h1>` — so this is not a parity
 * break, it is a documented divergence.
 *
 * This test exists so the divergence cannot be "fixed" in either direction
 * without someone reading why. If a fourth page ever needs the same treatment,
 * add it here with its upstream title.
 */
const ROOT = process.cwd();
const UPSTREAM_PAGES = upstreamPath('packages/kumo-docs-astro/src/pages');

const DIVERGENCES = [
  {
    doc: 'CloudflareLogoDoc',
    upstreamFile: 'components/cloudflare-logo.mdx',
    upstreamTitle: 'CloudflareLogo',
    portTitle: 'Cloudflare logo',
  },
  {
    doc: 'CommandPaletteDoc',
    upstreamFile: 'components/command-palette.mdx',
    upstreamTitle: 'CommandPalette',
    portTitle: 'Command Palette',
  },
  {
    doc: 'DatePickerDoc',
    upstreamFile: 'components/date-picker.mdx',
    upstreamTitle: 'DatePicker',
    portTitle: 'Date Picker',
  },
  // Found by the global guard below, not by reading. Six upstream pages title
  // themselves with the identifier; the port had spaced three of them and left
  // these three camelCase, so it was inconsistent with itself.
  {
    doc: 'CodeHighlightedDoc',
    upstreamFile: 'components/code-highlighted.mdx',
    upstreamTitle: 'CodeHighlighted',
    portTitle: 'Code Highlighted',
  },
  {
    doc: 'InputAreaDoc',
    upstreamFile: 'components/input-area.mdx',
    upstreamTitle: 'InputArea',
    portTitle: 'Input Area',
  },
  {
    doc: 'InputGroupDoc',
    upstreamFile: 'components/input-group.mdx',
    upstreamTitle: 'InputGroup',
    portTitle: 'Input Group',
  },
];

const read = (p) => readFileSync(join(ROOT, p), 'utf8');

describe('page titles — the six recorded divergences', () => {
  for (const entry of DIVERGENCES) {
    it(`${entry.doc} keeps its spaced title`, () => {
      const doc = read(`src/lib/docs/${entry.doc}.svelte`);
      expect(doc, `${entry.doc} should say "${entry.portTitle}"`).toContain(
        `<h1>${entry.portTitle}</h1>`
      );
      // And must not have drifted to the camelCase identifier.
      expect(doc, `${entry.doc} drifted to the component name`).not.toContain(
        `<h1>${entry.upstreamTitle}</h1>`
      );
    });

    it.skipIf(!hasOriginal)(`${entry.doc}: upstream really does use the camelCase title`, () => {
      // If upstream changes, this fails and the divergence note must be revisited
      // rather than silently becoming wrong.
      const upstream = readFileSync(join(UPSTREAM_PAGES, entry.upstreamFile), 'utf8');
      expect(upstream, `upstream title changed for ${entry.upstreamFile}`).toContain(
        `title: "${entry.upstreamTitle}"`
      );
    });
  }

  it.skipIf(!hasOriginal)('upstream is inconsistent, which is why this is a judgement call', () => {
    // Two block pages use spaced titles. That inconsistency is the whole
    // argument for following the majority rather than the letter.
    const pageHeader = readFileSync(join(UPSTREAM_PAGES, 'blocks/page-header.mdx'), 'utf8');
    expect(pageHeader).toContain('title: "Page Header"');
    const resourceList = readFileSync(join(UPSTREAM_PAGES, 'blocks/resource-list.mdx'), 'utf8');
    expect(resourceList).toContain('title: "Resource List"');
  });

  it('every h1 is spaced words, not a camelCase identifier', () => {
    // A cheap global guard: no page title should look like an identifier.
    const { readdirSync } = require('node:fs');
    const docs = readdirSync(join(ROOT, 'src/lib/docs')).filter((f) => f.endsWith('Doc.svelte'));
    const offenders = [];
    for (const file of docs) {
      const src = read(`src/lib/docs/${file}`);
      for (const m of src.matchAll(/<h1>([^<]*)<\/h1>/g)) {
        const title = m[1].trim();
        if (/^[A-Z][a-z]+[A-Z]/.test(title)) offenders.push(`${file}: ${title}`);
      }
    }
    expect(offenders, `camelCase page titles: ${offenders.join(', ')}`).toEqual([]);
  });

  it('the AGENTS.md parity rule says h2/h3/h4, not h1', () => {
    // The contract must stay explicit about what it covers.
    const agents = read('AGENTS.md');
    expect(agents).toMatch(/Urutan `<h2>`\/`<h3>`/);
  });
});
