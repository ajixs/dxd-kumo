import { describe, expect, it } from 'vitest';
import { AVAILABLE_SLUGS } from '../src/lib/docs/nav-data.js';

const expected = [
  'loader', 'tooltip', 'button', 'label', 'field', 'input', 'input-area', 'input-group',
  'text', 'layer-card', 'icon', 'badge', 'grid', 'meter',
];

describe('documentation availability', () => {
  it('uses one canonical list for every routed documentation page', () => {
    expect([...AVAILABLE_SLUGS]).toEqual(expected);
  });
});
