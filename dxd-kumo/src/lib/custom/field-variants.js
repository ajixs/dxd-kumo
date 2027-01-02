// Field variants — 1:1 port of field.tsx (Base UI Field → plain Svelte wrapper).
import { cn } from '../../utils/cn.js';

export const KUMO_FIELD_VARIANTS = {
  // Field currently has no variant options but structure is ready for future additions
};

export const KUMO_FIELD_DEFAULT_VARIANTS = {};

/**
 * Normalize an error prop that may be a string or structured object
 * into the `{ message, match }` shape expected by <Field>.
 * @param {string | { message; match } | undefined} error
 * @returns {{ message; match } | undefined}
 */
export function normalizeFieldError(error) {
  if (!error) return undefined;
  if (typeof error === 'string') return { message: error, match: true };
  return error;
}

/** Unique id generator for label <-> control association. */
export function uniqueId(prefix = 'kumo') {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Field wrapper classnames (grid layout, control first, error/description layout). */
export function fieldVariants({ controlFirst = false } = {}) {
  return cn(
    // Base styles - vertical layout (default)
    'grid gap-2',

    // Horizontal layout for checkbox and switch
    'has-[input[type=checkbox]]:grid-cols-[auto_1fr] has-[input[type=checkbox]]:items-center',
    'has-[[role=switch]]:grid-cols-[auto_1fr] has-[[role=switch]]:items-center',

    controlFirst && [
      'has-[input[type=checkbox]]:flex has-[input[type=checkbox]]:flex-row-reverse has-[input[type=checkbox]]:flex-wrap has-[input[type=checkbox]]:items-center has-[input[type=checkbox]]:justify-end',
      'has-[[role=switch]]:flex has-[[role=switch]]:flex-row-reverse has-[[role=switch]]:flex-wrap has-[[role=switch]]:items-center has-[[role=switch]]:justify-end',
      '[&>label]:max-w-fit [&>label]:flex-1',
    ],
  );
}
