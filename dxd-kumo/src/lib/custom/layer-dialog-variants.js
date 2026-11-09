// Port of Kumo layer-dialog variant definitions (upstream: layer-dialog/layer-dialog.tsx).
// The Svelte port keeps the exact same variant tables so the classes stay in
// sync with the React implementation.
import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

/** Desktop-only width variants. Mobile dialogs always remain full-width. */
export const KUMO_LAYER_DIALOG_VARIANTS = {
  size: {
    sm: {
      classes: 'sm:max-w-md',
      description: 'Compact desktop dialog width (448px)',
    },
    base: {
      classes: 'sm:max-w-xl',
      description: 'Default desktop dialog width (576px)',
    },
    lg: {
      classes: 'sm:max-w-2xl',
      description: 'Large desktop dialog width (672px)',
    },
    xl: {
      classes: 'sm:max-w-3xl',
      description: 'Extra large desktop dialog width (768px)',
    },
  },
  verticalAlign: {
    top: {
      classes: 'sm:items-start sm:pt-16 sm:pb-6',
      description: 'Align the desktop dialog near the top of the viewport',
    },
    center: {
      classes: 'sm:items-center sm:py-6',
      description: 'Center the desktop dialog vertically',
    },
  },
};

export const KUMO_LAYER_DIALOG_DEFAULT_VARIANTS = {
  size: 'base',
  verticalAlign: 'center',
};

/**
 * Svelte context key that propagates the desktop media-query result, the
 * `dismissDisabled` flag and the alert flag from `LayerDialog.Root` /
 * `LayerDialog.Alert` down to every dialog part (upstream uses React context).
 */
export const LAYER_DIALOG_CONTEXT_KEY = 'kumo-layer-dialog-context';

/**
 * Svelte context key under which `LayerDialog.Content` collects the snippets
 * registered by `Title`, `Description`, `Body` and `Actions`.
 */
export const LAYER_DIALOG_SLOTS_KEY = 'kumo-layer-dialog-slots';

/**
 * Svelte context key for the portal container that `LayerDialog.Action`
 * split-button menus must render into (mirrors upstream's
 * LayerDialogPortalContainerContext).
 */
export const LAYER_DIALOG_PORTAL_KEY = 'kumo-layer-dialog-portal-container';

/** Scroll distance before the header description condenses. */
export const SCROLL_THRESHOLD = 8;
/** Overflow that must remain after the description collapses. */
export const CONDENSE_MIN_OVERFLOW = 16;

/** Composition error messages (same wording as upstream). */
export const LAYER_DIALOG_COMPOSITION_ERROR =
  'LayerDialog.Content requires exactly one direct LayerDialog.Title and LayerDialog.Body, with an optional direct LayerDialog.Description and LayerDialog.Actions.';
export const LAYER_DIALOG_ALERT_COMPOSITION_ERROR =
  'LayerDialog.Alert requires exactly one direct LayerDialog.Title, LayerDialog.Body, and LayerDialog.Actions, with an optional direct LayerDialog.Description.';

/** Build the viewport (alignment) classes for a vertical alignment value. */
export function layerDialogViewportClasses(
  verticalAlign = KUMO_LAYER_DIALOG_DEFAULT_VARIANTS.verticalAlign,
) {
  return cn(
    'pointer-events-none fixed inset-0 z-40 flex items-end justify-center sm:px-4',
    resolveVariant(
      KUMO_LAYER_DIALOG_VARIANTS.verticalAlign,
      verticalAlign,
      KUMO_LAYER_DIALOG_DEFAULT_VARIANTS.verticalAlign,
    ).classes,
  );
}

/** Build the popup classes for a size value. */
export function layerDialogPopupClasses(
  size = KUMO_LAYER_DIALOG_DEFAULT_VARIANTS.size,
) {
  return cn(
    'pointer-events-auto fixed inset-x-0 bottom-0 flex max-h-[85dvh] min-h-0 w-full max-w-none transform-gpu overflow-visible outline-none sm:static sm:max-h-full sm:rounded-xl',
    resolveVariant(
      KUMO_LAYER_DIALOG_VARIANTS.size,
      size,
      KUMO_LAYER_DIALOG_DEFAULT_VARIANTS.size,
    ).classes,
  );
}
