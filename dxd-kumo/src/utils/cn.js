/**
 * Conflict-aware class merger (port of Kumo `cn()`).
 *
 * Plain string join is FORBIDDEN — conflicting Tailwind utilities
 * (e.g. `rounded-lg` + `rounded-full`) would both apply and the winner
 * depends on CSS order.
 *
 * Kumo's source `cn.ts` is `export { cn } from "cn"` (the `cn` package,
 * which is clsx + tailwind-merge). This port uses tailwind-merge directly
 * (no clsx needed — we only accept strings, not arrays/objects, which is
 * all Kumo's components pass).
 *
 * Behavior matches Kumo:
 *   cn('text-sm', 'text-kumo-default')  -> 'text-sm text-kumo-default'
 *   cn('rounded-lg', 'rounded-full')    -> 'rounded-full'
 *   cn('px-2', 'py-1')                  -> 'px-2 py-1' (no conflict)
 *   cn('text-sm', 'text-lg')            -> 'text-lg'
 */
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(...inputs.filter(Boolean));
}

const toHex = (n) => n.toString(16).padStart(2, '0');

/**
 * Collision-resistant id generator (1:1 port of Kumo `safeRandomId`).
 *
 * Prefers `crypto.randomUUID()`, falls back to an RFC4122 v4 built from
 * `crypto.getRandomValues()`, and only then to a Math.random fallback. Unlike
 * a module-scoped counter it stays unique across separate module instances,
 * which matters for SSR/hydration where the server and client both mint ids.
 */
export function safeRandomId() {
  const g = typeof globalThis !== 'undefined' ? globalThis : {};
  const c = g.crypto;
  if (c && typeof c.randomUUID === 'function') {
    return c.randomUUID();
  }
  // RFC4122 v4 using getRandomValues if available.
  if (c && typeof c.getRandomValues === 'function') {
    const bytes = new Uint8Array(16);
    c.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40; // version 4
    bytes[8] = (bytes[8] & 0x3f) | 0x80; // variant 10
    const hex = Array.from(bytes, toHex).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }
  // Last-resort fallback.
  return `r${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
}
