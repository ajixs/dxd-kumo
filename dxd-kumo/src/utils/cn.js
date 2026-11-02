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
