import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

// Regenerate the catalog and compare with the file already on disk. The
// generator is deterministic, so any difference means the committed copy was
// not regenerated after a registry/component/doc change.
describe('component catalog freshness', () => {
  it('KUMO-COMPONENTS.md matches a fresh generation', () => {
    const before = readFileSync('KUMO-COMPONENTS.md', 'utf8');
    execFileSync('node', ['scripts/generate-component-catalog.js'], {
      cwd: process.cwd(),
      stdio: 'ignore',
    });
    const after = readFileSync('KUMO-COMPONENTS.md', 'utf8');
    expect(after, 'KUMO-COMPONENTS.md is stale. Run `npm run catalog` and commit the result.').toBe(
      before
    );
  });
});
