import { describe, it, expect } from 'vitest';
import { getComponentData } from '../src/lib/docs/component-registry.js';
describe('sidebar registry', () => {
  it('has all documented parts', () => {
    for (const k of ['Sidebar','Sidebar.Provider','Sidebar.MenuButton']) {
      const d = getComponentData(k);
      expect(d, k).toBeTruthy();
      expect(d.props.length, k).toBeGreaterThan(0);
    }
  });
});
