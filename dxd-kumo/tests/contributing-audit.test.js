import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Contributing page audit.
 *
 * Reference: original/.../pages/contributing.mdx
 *
 * THE WHOLE PAGE DESCRIBED A REPOSITORY THAT IS NOT THIS ONE.
 *
 * Every command on it belongs to the upstream monorepo: pnpm workspaces,
 * packages/kumo, packages/kumo-docs-astro, changesets, pkg.pr.new. Measured
 * against this repo, every single one is absent:
 *
 *   pnpm lint / typecheck / format / changeset        -> not in package.json
 *   pnpm --filter @cloudflare/kumo test               -> no such script
 *   pnpm --filter @cloudflare/kumo new:component      -> no such script
 *   pnpm-workspace.yaml                               -> does not exist
 *   package name / manager                            -> @dxd/kumo, npm
 *
 * The worst line was "When adding a new component, scaffold it (do not create
 * files manually)" followed by a scaffolder that does not exist — leaving a reader
 * with no way to proceed at all.
 *
 * The prose is kept verbatim for parity. Two visible notes were added: a mapping
 * table from each upstream command to what actually works here, and a scaffold
 * note listing the five files a new component needs plus the three places it must
 * be registered. Both are asserted below, along with the fact that the upstream
 * commands really are missing, so the notes cannot silently go stale.
 *
 * Verified in the browser: 12 h2 sections plus the one h3, 1 table (the mapping
 * one), 0 ComponentExamples, no overflow, no console errors.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/ContributingDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const PKG = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));

/** Text a reader actually sees: no comments, no tags. */
const visibleText = () =>
  MARKUP.replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();

describe('Contributing — structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Before You Start', '1. Get Set Up Once', 'Repository Access and Branching',
      '2. Pick the Right Contribution Type', '3. Start the Dev Loop',
      '4. Implement the Change', '5. Run Validation Before PR',
      '6. Handle Changesets Correctly', '7. Open and Maintain the PR',
      'PR Previews and Tests', 'Release Process (How Your Change Ships)',
      'Practical Guidelines', 'Related Docs',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('is a prose page: no ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(0);
  });

  it('keeps the reference prose', () => {
    const body = visibleText();
    for (const phrase of [
      'start with alignment before coding',
      'Comment on an existing issue or open one first',
      'Confirm scope, API direction, and migration impact',
      'PR review is required before merge',
    ]) {
      expect(body, `missing prose: ${phrase}`).toContain(phrase);
    }
  });
});

describe('Contributing — the upstream commands really are missing here', () => {
  it('none of the scripts the page names exist', () => {
    // Guards the mapping table against a future change: if one of these is added,
    // the table becomes wrong and this fails.
    for (const script of ['lint', 'typecheck', 'format', 'changeset', 'test', 'new:component']) {
      expect(PKG.scripts[script], `${script} now exists; update the mapping table`).toBeUndefined();
    }
  });

  it('this is not a pnpm workspace', () => {
    expect(existsSync(join(ROOT, 'pnpm-workspace.yaml')), 'a pnpm workspace appeared').toBe(false);
    expect(PKG.packageManager ?? '').not.toContain('pnpm');
  });

  it('the package is @dxd/kumo, not @cloudflare/kumo', () => {
    expect(PKG.name).toBe('@dxd/kumo');
  });

  it('there is no scaffolder in scripts/', () => {
    const scripts = readFileSync(join(ROOT, 'package.json'), 'utf8');
    expect(scripts).not.toContain('new:component');
    // And no file pretends to be one.
    expect(existsSync(join(ROOT, 'scripts/scaffold.mjs'))).toBe(false);
    expect(existsSync(join(ROOT, 'scripts/new-component.mjs'))).toBe(false);
  });

  it('the scripts the page maps to DO exist', () => {
    // The replacement commands must be real, or the note is as wrong as the page.
    for (const script of ['build', 'dev', 'check:tokens', 'check:styles', 'test:layout']) {
      expect(PKG.scripts[script], `${script} is missing; the mapping is wrong`).toBeTruthy();
    }
    expect(PKG.devDependencies.vitest ?? PKG.dependencies?.vitest).toBeTruthy();
  });
});

describe('Contributing — the page says so', () => {
  it('a mapping table is present and visible', () => {
    const body = visibleText();
    expect(body).toContain('this page describes');
    expect(body).toContain('contributing to the upstream monorepo');
    expect(body).toContain('npm run build');
    expect(body).toContain('npx vitest run');
  });

  it('it names what is missing, not just what to use instead', () => {
    const body = visibleText();
    expect(body).toContain('Tidak ada changesets');
    expect(body).toContain('Tidak ada scaffolder');
  });

  it('it gives the real pre-PR checklist', () => {
    const body = visibleText();
    for (const cmd of ['npx vitest run', 'npm run build', 'npm run check:tokens', 'npm run check:styles', 'npm run test:layout']) {
      expect(body, `checklist is missing ${cmd}`).toContain(cmd);
    }
  });

  it('the scaffold note lists the files and the registration points', () => {
    const body = visibleText();
    expect(body).toContain('no scaffolder');
    expect(body).toContain('src/lib/custom/Name.svelte');
    expect(body).toContain('name-variants.js');
    expect(body).toContain('component-registry.js');
    expect(body).toContain('src/App.svelte');
  });

  it('the directories the note names exist', () => {
    for (const dir of ['src/lib/custom', 'src/lib/docs', 'tests', 'src/lib/components']) {
      expect(existsSync(join(ROOT, dir)), `${dir} does not exist`).toBe(true);
    }
  });

  it('both notes are visible markup, not HTML comments', () => {
    const withoutComments = MARKUP.replace(/<!--[\s\S]*?-->/g, '');
    const count = (withoutComments.match(/Note for this port:/g) ?? []).length;
    expect(count, 'a note is hidden in a comment').toBe(2);
  });

  it('the rendered page carries both notes', async () => {
    const { default: Doc } = await import('../src/lib/docs/ContributingDoc.svelte');
    const { container } = render(Doc);
    const text = container.textContent.replace(/\s+/g, ' ');
    expect(text).toContain('this page describes');
    expect(text).toContain('no scaffolder');
    expect(container.querySelectorAll('table').length, 'the mapping table did not render').toBe(1);
  });
});
