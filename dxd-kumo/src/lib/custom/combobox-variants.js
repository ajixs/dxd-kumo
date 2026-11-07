// combobox-variants.js — KUMO_COMBOBOX_VARIANTS, KUMO_COMBOBOX_DEFAULT_VARIANTS,
// comboboxVariants(), icon size map, trigger padding map.
import { KUMO_INPUT_VARIANTS, KUMO_INPUT_DEFAULT_VARIANTS } from './input-variants.js';
import { resolveVariant } from '../../utils/resolve-variant.js';
import { cn } from '../../utils/cn.js';

// Size variants (mirrors Input sizes).
export const KUMO_COMBOBOX_VARIANTS = {
  size: KUMO_INPUT_VARIANTS.size,
  inputSide: {
    right: { classes: '', description: 'Input positioned inline to the right of chips' },
    top: { classes: '', description: 'Input positioned above chips' },
  },
};

export const KUMO_COMBOBOX_DEFAULT_VARIANTS = {
  size: KUMO_INPUT_DEFAULT_VARIANTS.size,
  inputSide: 'right',
};

/** comboboxVariants — resolves the inputSide axis (upstream combobox.tsx). */
export function comboboxVariants({ inputSide = KUMO_COMBOBOX_DEFAULT_VARIANTS.inputSide } = {}) {
  return cn(resolveVariant(KUMO_COMBOBOX_VARIANTS.inputSide, inputSide, KUMO_COMBOBOX_DEFAULT_VARIANTS.inputSide).classes);
}

// TriggerValue icon styles per size.
export const KUMO_COMBOBOX_TRIGGER_VALUE_ICONS = {
  xs: { padding: 'pr-5', iconSize: 12, iconRight: 'right-1' },
  sm: { padding: 'pr-6', iconSize: 14, iconRight: 'right-1.5' },
  base: { padding: 'pr-8', iconSize: 16, iconRight: 'right-2' },
  lg: { padding: 'pr-10', iconSize: 18, iconRight: 'right-3' },
};

// TriggerInput icons per size (pr for input padding-right, clear right offset, caret right offset).
export const KUMO_COMBOBOX_TRIGGER_INPUT_ICONS = {
  xs: { padding: 'pr-7', iconSize: 12, clearRight: 'right-5', caretRight: 'right-1' },
  sm: { padding: 'pr-9', iconSize: 14, clearRight: 'right-6', caretRight: 'right-1.5' },
  base: { padding: 'pr-12', iconSize: 16, clearRight: 'right-8', caretRight: 'right-2' },
  lg: { padding: 'pr-14', iconSize: 18, clearRight: 'right-9', caretRight: 'right-3' },
};

// TriggerValue classes for size.
export function comboboxTriggerValueClasses(size) {
  return cn(
    resolveVariant(KUMO_COMBOBOX_VARIANTS.size, size, KUMO_COMBOBOX_DEFAULT_VARIANTS.size).classes,
    'relative flex items-center',
  );
}

// TriggerInput wrapper classes (inner div).
export function comboboxTriggerInputWrapper() {
  return 'relative inline-block w-full';
}

// TriggerMultipleWithInput min-height per size.
export const KUMO_COMBOBOX_SIZE_MIN_HEIGHT = {
  xs: 'min-h-5',
  sm: 'min-h-6.5',
  base: 'min-h-9',
  lg: 'min-h-10',
};

// Chip classes.
export const KUMO_COMBOBOX_CHIP = {
  base: 'flex items-center gap-2.5 h-6 pr-[3px] pl-2 rounded-sm ring-1 ring-kumo-hairline bg-kumo-overlay text-sm',
  remove: 'cursor-pointer rounded-md p-1 hover:bg-kumo-fill-hover flex bg-transparent',
};
