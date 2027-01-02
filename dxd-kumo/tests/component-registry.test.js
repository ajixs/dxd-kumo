import { readFile } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';

describe('component registry', () => {
  it('documents every implemented Badge variant', () => {
    const variant = COMPONENT_REGISTRY.Badge.props.find((prop) => prop.name === 'variant');
    expect(variant.type).toContain('"destructive"');
    expect(variant.type).toContain('"teal-subtle"');
  });

  it('marks Meter label as required', () => {
    const label = COMPONENT_REGISTRY.Meter.props.find((prop) => prop.name === 'label*');
    expect(label).toBeDefined();
  });

  it('does not define duplicate top-level component keys', async () => {
    const source = await readFile(
      `${process.cwd()}/src/lib/docs/component-registry-loaders.js`,
      'utf8',
    );
    const keys = [...source.matchAll(/^  "([^"]+)": \(\) => import/gm)].map(
      (match) => match[1],
    );

    expect(keys.length).toBeGreaterThan(100);
    expect(keys).toHaveLength(new Set(keys).size);
    expect(keys.sort()).toEqual(Object.keys(COMPONENT_REGISTRY).sort());
  });
});
