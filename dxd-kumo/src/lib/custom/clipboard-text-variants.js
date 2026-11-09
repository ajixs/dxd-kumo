// ClipboardText variants — 1:1 from clipboard-text.tsx.
//
// The `size` variants map to a text size plus a button size that is passed to
// both `inputVariants` (the field surface) and the ghost copy/visibility
// buttons.
import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

/** ClipboardText size variant definitions mapping sizes to their Tailwind classes. */
export const KUMO_CLIPBOARD_TEXT_VARIANTS = {
  size: {
    sm: {
      classes: 'text-xs',
      buttonSize: 'sm',
      description: 'Small clipboard text for compact UIs',
    },
    base: {
      classes: 'text-sm',
      buttonSize: 'base',
      description: 'Default clipboard text size',
    },
    lg: {
      classes: 'text-sm',
      buttonSize: 'lg',
      description: 'Large clipboard text for prominent display',
    },
  },
};

export const KUMO_CLIPBOARD_TEXT_DEFAULT_VARIANTS = {
  size: 'lg',
};

/** Slide animation used to crossfade the copy icon into the check icon. */
export const KUMO_CLIPBOARD_TEXT_ANIMATIONS = {
  slide: {
    initial:
      'pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 translate-y-full',
    animate: 'translate-y-0 opacity-100',
    end: 'pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 -translate-y-full',
  },
};

/** Feedback window (ms) the check icon / toast stays visible after a copy. */
export const COPIED_FEEDBACK_MS = 1500;

/** ClipboardText classnames: base styles + size. */
export function clipboardTextVariants({
  size = KUMO_CLIPBOARD_TEXT_DEFAULT_VARIANTS.size,
} = {}) {
  return cn(
    // Base styles
    'flex items-center gap-0 overflow-hidden bg-kumo-base px-0 font-mono',
    // Apply size styles from KUMO_CLIPBOARD_TEXT_VARIANTS
    resolveVariant(
      KUMO_CLIPBOARD_TEXT_VARIANTS.size,
      size,
      KUMO_CLIPBOARD_TEXT_DEFAULT_VARIANTS.size,
    ).classes,
  );
}
