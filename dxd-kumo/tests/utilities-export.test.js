import { describe, it, expect } from 'vitest';
import { cn, safeRandomId } from '../src/lib/custom/index.js';
import { safeRandomId as direct } from '../src/utils/cn.js';
describe('utility exports', () => {
  it('exports cn and safeRandomId from the barrel', () => {
    expect(typeof cn).toBe('function');
    expect(typeof safeRandomId).toBe('function');
    expect(safeRandomId).toBe(direct);
  });
  it('safeRandomId returns unique RFC4122-ish ids', () => {
    const ids = new Set(Array.from({ length: 200 }, () => safeRandomId()));
    expect(ids.size).toBe(200);
    for (const id of ids) expect(id.length).toBeGreaterThan(10);
  });
  it('cn still merges conflicting tailwind classes', () => {
    expect(cn('rounded-lg', 'rounded-full')).toBe('rounded-full');
  });
});
