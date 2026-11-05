import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

const app = readFileSync(`${process.cwd()}/src/App.svelte`, 'utf8');

describe('Dropdown docs route', () => {
  it('imports and maps DropdownDoc instead of falling back to StubDoc', () => {
    expect(app).toContain("import DropdownDoc from './lib/docs/DropdownDoc.svelte';");
    expect(app).toMatch(/dropdown:\s*DropdownDoc/);
  });
});
