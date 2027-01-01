// Port of Kumo dialog variant definitions (upstream: dialog/dialog.tsx),
// plus the Svelte context key that propagates the dialog `role` to all
// sub-components (upstream uses React context for the same purpose).
import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

/** Dialog size variant definitions mapping sizes to their minimum widths. */
export const KUMO_DIALOG_VARIANTS = {
  size: {
    base: {
      classes: 'sm:w-96',
      description: 'Default dialog width (384px)',
    },
    sm: {
      classes: 'sm:w-72',
      description: 'Small dialog for simple confirmations (288px)',
    },
    lg: {
      classes: 'sm:w-[32rem]',
      description: 'Large dialog for complex content (512px)',
    },
    xl: {
      classes: 'sm:w-[48rem]',
      description: 'Extra large dialog for detailed views (768px)',
    },
  },
  role: {
    dialog: {
      classes: '',
      description: 'Standard dialog for general-purpose modals',
    },
    alertdialog: {
      classes: '',
      description:
        'Alert dialog for confirmation flows requiring explicit user acknowledgment',
    },
  },
};

export const KUMO_DIALOG_DEFAULT_VARIANTS = {
  size: 'base',
  role: 'dialog',
};

/**
 * Design tokens consumed by the Figma plugin (upstream `KUMO_DIALOG_STYLING`).
 * Kept for parity; the Svelte components themselves use Tailwind classes.
 */
export const KUMO_DIALOG_STYLING = {
  dimensions: {
    sm: {
      width: 350,
      titleSize: 20,
      descSize: 16,
      padding: 16,
      gap: 8,
      buttonSize: 'sm',
    },
    base: {
      width: 384,
      titleSize: 20,
      descSize: 16,
      padding: 24,
      gap: 16,
      buttonSize: 'base',
    },
    lg: {
      width: 512,
      titleSize: 20,
      descSize: 16,
      padding: 24,
      gap: 16,
      buttonSize: 'base',
    },
    xl: {
      width: 768,
      titleSize: 20,
      descSize: 16,
      padding: 24,
      gap: 16,
      buttonSize: 'base',
    },
  },
  baseTokens: {
    background: 'color-surface',
    text: 'text-color-surface',
    borderRadius: 12,
    shadow: 'shadow-m',
  },
  backdrop: {
    background: 'color-surface-secondary',
    opacity: 0.8,
  },
  header: {
    title: { fontWeight: 600, color: 'text-color-surface' },
    closeIcon: { name: 'ph-x', size: 20, color: 'text-color-muted' },
  },
  description: {
    fontWeight: 400,
    color: 'text-color-muted',
  },
  buttons: {
    primary: { background: 'color-primary', text: 'white' },
    secondary: { ring: 'color-border', text: 'text-color-surface' },
  },
};

/**
 * Svelte context key that propagates the dialog's `role` (and the
 * `disablePointerDismissal` flag) from `Dialog.Root` down to `Dialog`,
 * `Dialog.Trigger`, `Dialog.Title`, `Dialog.Description` and `Dialog.Close`
 * so each part can swap its bits-ui primitive (Dialog vs AlertDialog).
 */
export const DIALOG_ROLE_CONTEXT_KEY = 'kumo-dialog-role-context';

/**
 * Build the dialog popup classes for the given size (port of the upstream
 * `dialogVariants` helper). Matches the current upstream main (commit d8a668e):
 * the panel is bounded to the dynamic viewport and tall content scrolls inside
 * it, with `*:shrink-0` so LayerCard sections keep their height.
 */
export function dialogVariants({ size = KUMO_DIALOG_DEFAULT_VARIANTS.size } = {}) {
  return cn(
    // Bound the panel to the dynamic viewport and scroll tall content.
    // LayerCard sections must retain their height instead of shrinking and clipping.
    // Deviation from upstream (user request): z-50 keeps the popup above the
    // docs shell's sticky navigation, and top-16 on mobile clears the ~44px
    // topbar so the panel is never clipped behind the burger menu.
    //
    // `overflow-auto` + `overflow-x-hidden` rather than the longhand pair
    // `overflow-x-hidden overflow-y-auto`: LayerCard already contributes
    // `overflow-hidden`, and twMerge only dedupes a shorthand against a
    // shorthand. The longhand pair left `overflow-hidden` in the class list, so
    // scrolling worked only because `.overflow-y-auto` happened to be emitted
    // after `.overflow-hidden` in the stylesheet. A shorthand override plus an
    // x-axis longhand pin is deterministic.
    'ring ring-kumo-line fixed top-16 left-1/2 z-50 w-full max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-4rem)] -translate-x-1/2 overflow-auto overflow-x-hidden overscroll-contain *:shrink-0 rounded-xl bg-kumo-base text-kumo-default duration-150 data-ending-style:scale-90 data-ending-style:opacity-0 data-starting-style:scale-90 data-starting-style:opacity-0',
    // Apply size from KUMO_DIALOG_VARIANTS
    resolveVariant(
      KUMO_DIALOG_VARIANTS.size,
      size,
      KUMO_DIALOG_DEFAULT_VARIANTS.size
    ).classes
  );
}
