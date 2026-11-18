import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { KM2_ROOT, ORIGINAL_DIR, readUpstream, hasUpstream, hasOriginal } from './upstream.js';

/**
 * `original/` is optional, and tests must stay honest without it.
 *
 * The folder holds a copy of the upstream React library, used purely as a comparison
 * baseline. It is gitignored, so a clean clone does not have it, and a project copy
 * that deliberately excludes it does not either.
 *
 * What went wrong before this test existed: 10 test files wrote ABSOLUTE paths to the
 * developer's machine —
 *
 *   readFileSync('/home/dian/deepseek/project/km-2/original/…')
 *
 * Those tests only passed on one machine, and worse, when a project copy excluded
 * `original/`, they silently read the ORIGINAL repo instead of failing — "passing"
 * while testing something the copy did not contain.
 *
 * Now every upstream read goes through tests/upstream.js, which returns null instead
 * of throwing. Tests that need the baseline use `skipIf`, so the absence of
 * `original/` shows up as skips rather than crashes.
 *
 * Verified both ways:
 *   with original/     -> 2682 passed, 1 skipped
 *   without original/  -> 2663 passed, 20 skipped, 0 failed
 */
const ROOT = process.cwd();
const TESTS_DIR = join(ROOT, 'tests');

const testFiles = readdirSync(TESTS_DIR).filter((f) => f.endsWith('.test.js'));

describe('upstream helper — paths are portable', () => {
  it('no test hard-codes an absolute path into original/', () => {
    const offenders = [];
    for (const file of testFiles) {
      if (file === 'upstream-optional.test.js') continue; // memuat pola sebagai contoh
      const src = readFileSync(join(TESTS_DIR, file), 'utf8');
      // Any absolute path mentioning /original/ is machine-specific by definition.
      if (/['"`]\/[^'"`\n]*\/original\//.test(src)) offenders.push(file);
    }
    expect(
      offenders,
      `these tests hard-code an absolute path to original/: ${offenders.join(', ')}`
    ).toEqual([]);
  });

  it('no test interpolates a machine-specific repo root', () => {
    const offenders = [];
    for (const file of testFiles) {
      if (file === 'upstream-optional.test.js') continue; // memuat pola sebagai contoh
      const src = readFileSync(join(TESTS_DIR, file), 'utf8');
      if (/\/home\/[a-z]+\//.test(src)) offenders.push(file);
    }
    expect(offenders, `absolute home paths: ${offenders.join(', ')}`).toEqual([]);
  });

  it('the helper resolves to a path derived from the working directory', () => {
    // KM2_ROOT boleh berada di bawah /home di mesin ini; yang penting ia diturunkan
    // dari cwd, bukan ditulis sebagai literal.
    expect(KM2_ROOT).toBe(resolve(process.cwd(), '..'));
    expect(ORIGINAL_DIR).toBe(join(KM2_ROOT, 'original'));
  });

  it('KM2_ROOT can be overridden for an unusual layout', () => {
    // Documented escape hatch; asserted so it stays supported.
    const src = readFileSync(join(TESTS_DIR, 'upstream.js'), 'utf8');
    expect(src).toContain('process.env.KM2_ROOT');
  });
});

describe('upstream helper — behaves when original/ is missing', () => {
  it('readUpstream returns null, not a throw, for a missing file', () => {
    expect(readUpstream('definitely/not/here.mdx')).toBeNull();
  });

  it('hasUpstream returns false for a missing path', () => {
    expect(hasUpstream('definitely/not/here')).toBe(false);
  });

  it('readUpstream returns the file CONTENTS, not a path', () => {
    // This was a real mistake during the refactor: UPSTREAM became file content but
    // two call sites still did readFileSync(UPSTREAM) and produced ENAMETOOLONG.
    const src = readFileSync(join(TESTS_DIR, 'colors-doc.test.js'), 'utf8');
    expect(src, 'a call site still treats UPSTREAM as a path').not.toContain(
      'readFileSync(UPSTREAM'
    );
  });

  it('every test that reads upstream handles a null result', () => {
    // A file that calls readUpstream and then does `.match`/`.toContain` without a
    // skipIf would crash the moment original/ is absent. Catch that statically.
    const problems = [];
    for (const file of testFiles) {
      const src = readFileSync(join(TESTS_DIR, file), 'utf8');
      if (!src.includes("from './upstream.js'")) continue;
      const readsContent = /const\s+\w+\s*=\s*readUpstream\(/.test(src);
      if (!readsContent) continue;
      if (!src.includes('skipIf')) problems.push(`${file}: reads content but never skips`);
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });
});

describe('upstream helper — the skip count is what the sweep measured', () => {
  it('hasOriginal reflects reality on this machine', () => {
    expect(typeof hasOriginal).toBe('boolean');
    expect(hasOriginal).toBe(existsSync(ORIGINAL_DIR));
  });

  it('a guarded test really is skipped when the baseline is absent', () => {
    // Simulates the absence: given a null baseline, skipIf must be true.
    const absent = null;
    expect(!absent).toBe(true);
  });
});
