// Select variants — 1:1 dari select.tsx upstream (size: xs|sm|base|lg).
//
// Sumber kebenaran:
// - Trigger: buttonVariants({ size }) + overlay "bg-kumo-control disabled:bg-kumo-control/50
//   data-[state=open]:bg-kumo-control justify-between font-normal focus:opacity-100
//   focus:ring-kumo-focus/50 focus-visible:ring-inset *:in-focus:opacity-100"
//   (upstream select.tsx:96-102).
// - KUMO_SELECT_VARIANTS.size = KUMO_INPUT_VARIANTS.size (upstream select.tsx:17-19).
// - triggerIconStyles: per-size icon size + warna caret (upstream select.tsx:107-115).
//
// Catatan parity live kumo-ui.com/components/select (6 Nov 2026):
//   trigger base: h-36 radius 8px px-12, bg-kumo-control, ring-kumo-line,
//   font 14px w400; caret svg 16px text-kumo-subtle.
import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';
import { buttonVariants } from './button-variants.js';
import { KUMO_INPUT_VARIANTS } from './input-variants.js';

export const KUMO_SELECT_VARIANTS = {
  size: KUMO_INPUT_VARIANTS.size,
};

export const KUMO_SELECT_DEFAULT_VARIANTS = {
  size: 'base',
};

export function selectVariants({ size = KUMO_SELECT_DEFAULT_VARIANTS.size } = {}) {
  return cn(
    buttonVariants({ size }),
    'bg-kumo-control disabled:bg-kumo-control/50 data-[state=open]:bg-kumo-control',
    'justify-between font-normal',
    'focus:opacity-100 focus:ring-kumo-focus/50 focus-visible:ring-inset *:in-focus:opacity-100',
  );
}

/** Per-size caret icon sizing (upstream select.tsx:107-115). */
export const KUMO_SELECT_TRIGGER_ICONS = {
  xs: { iconSize: 12, className: 'text-kumo-subtle' },
  sm: { iconSize: 14, className: 'text-kumo-subtle' },
  base: { iconSize: 16, className: 'text-kumo-subtle' },
  lg: { iconSize: 18, className: 'text-kumo-subtle' },
};

/** Resolve satu variant size dengan fallback default. */
export function resolveSelectSize(size) {
  return resolveVariant(KUMO_SELECT_VARIANTS, { size }, KUMO_SELECT_DEFAULT_VARIANTS);
}
