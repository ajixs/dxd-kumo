import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const CSS = readFileSync(join(process.cwd(), 'src/app.css'), 'utf8');

describe('docs prose CSS', () => {
  it('restores list markers for prose ul/ol and hr hairline', () => {
    expect(CSS).toContain('list-style: disc outside');
    expect(CSS).toContain('list-style: decimal outside');
    expect(CSS).toContain('border-top: 1px solid var(--color-kumo-hairline)');
  });

  it('does not let .kumo-prose override the main width with max-width:none', () => {
    const proseBlock = CSS.match(/\.kumo-prose\s*\{([\s\S]*?)\n\}/)?.[1] ?? '';
    expect(proseBlock).not.toMatch(/max-width\s*:\s*none/);
  });

  it('gives h4 a distinct size from body copy', () => {
    expect(CSS).toMatch(/\.kumo-prose :where\(h4\)[^{]*\{[^}]*font-size:\s*1rem/);
  });
});
