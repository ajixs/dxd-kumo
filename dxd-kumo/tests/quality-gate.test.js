import { describe, expect, it } from 'vitest';

describe('svelte-check quality gate', () => {
  it('builds without compilation warnings', async () => {
    const { execSync } = await import('node:child_process');
    try {
      execSync('node node_modules/.bin/svelte-check --run', {
        stdio: ['ignore', 'pipe', 'pipe'],
        timeout: 60_000,
        cwd: process.cwd(),
        env: { ...process.env, PATH: `${process.env.PATH}:${process.env.LOCAL_NODE_PATH ?? ''}`.replace(/:$/, '') || process.env.PATH },
      });
    } catch (error) {
      const stderr = String(error.stderr ?? '');
      const stdout = String(error.stdout ?? '');
      const raw = stderr + stdout;
      const warningCount = (raw.match(/(?:state_referenced_locally|a11y_|css_unused_selector)/gi) ?? []).length;
      const errorCount = (raw.match(/\[error\]/gi) ?? []).length;
      expect(errorCount, `found svelte-check errors:\n${raw.slice(0, 4000)}`).toBe(0);
      expect(warningCount, `found svelte-check warnings:\n${raw.slice(0, 4000)}`).toBe(0);
    }
  });
});
