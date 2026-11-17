import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * AGENTS-KOMPONEN.md must be a flat list of `## Component` sections.
 *
 * Two sections had silently been demoted to `###` — `Empty` and `Toolbar` — so
 * they rendered as subsections of whatever component preceded them (`Label` for
 * Toolbar, `CommandPalette` for Empty). Nothing caught it: the file still parsed,
 * the examples still ran, and a reader scrolling to `## Empty` simply did not
 * find one. `grep '^## '` showed 57 sections for 59 components and nobody
 * counted.
 *
 * This test counts. It derives the component list from the index table in
 * AGENTS.md and requires a `## ` section for every entry, no duplicates, and no
 * unknown sections beyond a documented allowlist. A `###` demotion fails here
 * because the section goes missing from the `## ` set.
 */
const ROOT = process.cwd();
const KOMPONEN = readFileSync(join(ROOT, 'AGENTS-KOMPONEN.md'), 'utf8');
const AGENTS = readFileSync(join(ROOT, 'AGENTS.md'), 'utf8');

/** Group notes that live in AGENTS-KOMPONEN.md but are not components. */
const NON_COMPONENT_SECTIONS = new Set(['Warna chart']);

/** Component names from the index table in AGENTS.md. */
function indexComponents() {
  const start = AGENTS.indexOf('| Komponen |');
  expect(start, 'the component index table is missing from AGENTS.md').toBeGreaterThan(-1);
  const rest = AGENTS.slice(start);
  const end = rest.indexOf('\n\nKomponen lain');
  const table = end === -1 ? rest : rest.slice(0, end);
  return [...table.matchAll(/^\| `([^`|]+)`/gm)].map((m) => m[1].split(',')[0].trim());
}

const sections = [...KOMPONEN.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());

describe('AGENTS-KOMPONEN.md — every component has a top-level section', () => {
  it('the index table yields a plausible component list', () => {
    const names = indexComponents();
    expect(names.length, 'could not read the component index').toBeGreaterThan(40);
  });

  it('every component in the index has a ## section', () => {
    const missing = indexComponents().filter((name) => !sections.includes(name));
    expect(
      missing,
      `components documented in AGENTS.md but missing a "## " section: ${missing.join(', ')}`
    ).toEqual([]);
  });

  it('no component section appears twice', () => {
    const seen = new Set();
    const dupes = [];
    for (const name of sections) {
      if (seen.has(name)) dupes.push(name);
      seen.add(name);
    }
    expect(dupes, `duplicated sections: ${dupes.join(', ')}`).toEqual([]);
  });

  it('no section is an unknown name', () => {
    const known = new Set([...indexComponents(), ...NON_COMPONENT_SECTIONS]);
    const unknown = sections.filter((s) => !known.has(s));
    expect(unknown, `sections not in the component index: ${unknown.join(', ')}`).toEqual([]);
  });

  it('the section count matches the component count', () => {
    // The direct count check. When `Empty` and `Toolbar` were demoted to `###`,
    // the file had 57 `## ` sections for 59 components and nobody noticed. A
    // demotion now changes this number.
    //
    // A `### Name` where Name is also a component is legitimate: parts like
    // `CommandPalette` -> `### Input` document a member under its parent. Those
    // are fine because the parent's own `## ` section still exists, which the
    // test above asserts.
    expect(sections.length).toBe(indexComponents().length + NON_COMPONENT_SECTIONS.size);
  });
});
