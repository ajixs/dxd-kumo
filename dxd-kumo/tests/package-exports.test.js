import { describe, expect, it } from 'vitest';

const granular = [
  ['badge', 'Badge'],
  ['button', 'Button'],
  ['field', 'Field'],
  ['grid', 'Grid'],
  ['icon', 'Icon'],
  ['input', 'Input'],
  ['input-group', 'InputGroup'],
  ['label', 'Label'],
  ['loader', 'Loader'],
  ['meter', 'Meter'],
  ['text', 'Text'],
  ['tooltip', 'Tooltip'],
];

describe('documented package exports', () => {
  it('resolves the root barrel', async () => {
    const root = await import('@dxd/kumo');
    expect(root.Grid).toBeDefined();
    expect(root.GridItem).toBeDefined();
  });

  it.each(granular)('resolves @dxd/kumo/components/%s', async (slug, name) => {
    const module = await import(`@dxd/kumo/components/${slug}`);
    expect(module[name]).toBeDefined();
  });
});
