// Port of Kumo toast variant definitions (upstream: toast/toast.tsx).
// Icons are referenced by name (see Icon.svelte / icon-paths.js) instead of
// React component references.
import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

/**
 * Toast styling configuration for Figma plugin consumption.
 * Toast has no user-facing variants but documents the styling structure.
 */
export const KUMO_TOAST_VARIANTS = {
  root: {
    classes:
      'rounded-lg border border-kumo-fill bg-kumo-control p-4 shadow-lg text-kumo-default',
    description: 'Toast container with background, border, and shadow',
  },
  title: {
    classes: 'text-[0.975rem] leading-5 font-medium text-kumo-default',
    description: 'Toast title with primary text color',
  },
  description: {
    classes: 'text-[0.925rem] leading-5 text-kumo-subtle',
    description: 'Toast description with muted text color',
  },
  close: {
    classes:
      'absolute top-2 right-2 size-5 rounded text-kumo-subtle hover:bg-current/15',
    description: 'Button-based close control with variant-aware hover tint',
  },
  variant: {
    default: {
      classes: 'border-kumo-fill bg-kumo-base',
      description: 'Default toast style',
    },
    success: {
      classes:
        'ring-[0.3px] ring-kumo-success bg-kumo-base [&_[data-toast-icon]]:text-kumo-success [&_[data-toast-title]]:text-kumo-success',
      description: 'Success toast for confirmations and positive outcomes',
      icon: 'check-circle',
    },
    error: {
      classes:
        'ring-[0.3px] ring-kumo-danger bg-kumo-base [&_[data-toast-icon]]:text-kumo-danger [&_[data-toast-title]]:text-kumo-danger',
      description: 'Error toast for critical issues',
      icon: 'warning-octagon',
    },
    warning: {
      classes:
        'ring-[0.3px] ring-kumo-warning bg-kumo-base [&_[data-toast-icon]]:text-kumo-warning [&_[data-toast-title]]:text-kumo-warning',
      description: 'Warning toast for cautionary messages',
      icon: 'warning',
    },
    info: {
      classes:
        'ring-[0.3px] ring-kumo-info bg-kumo-control [&_[data-toast-icon]]:text-kumo-info [&_[data-toast-title]]:text-kumo-info',
      description: 'Info toast for neutral informational messages',
      icon: 'info',
    },
  },
};

export const KUMO_TOAST_DEFAULT_VARIANTS = {
  variant: 'default',
};

/**
 * Toast styling configuration for Figma plugin consumption.
 * Provides structured metadata for generating Toast components in Figma.
 */
export const KUMO_TOAST_STYLING = {
  container: {
    width: 300,
    padding: 16,
    borderRadius: 8,
    background: 'bg-kumo-base',
    border: 'ring-[0.3px] ring-kumo-hairline',
    shadow: 'shadow-lg',
    gap: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: 500,
    color: 'text-color-surface',
  },
  description: {
    fontSize: 15,
    fontWeight: 400,
    color: 'text-color-muted',
  },
  closeButton: {
    size: 20,
    iconSize: 16,
    iconName: 'ph-x',
    iconColor: 'text-color-muted',
    hoverBackground: 'color-color-2',
    hoverColor: 'text-color-label',
    borderRadius: 4,
  },
};

/**
 * Build the toast surface classes for the given variant
 * (port of the upstream `toastVariants` helper).
 */
export function toastVariants({
  variant = KUMO_TOAST_DEFAULT_VARIANTS.variant,
} = {}) {
  return cn(
    // Base styles for the toast surface
    'rounded-xl ring ring-kumo-line bg-clip-padding p-4 shadow-lg',
    // Apply variant styles from KUMO_TOAST_VARIANTS
    resolveVariant(
      KUMO_TOAST_VARIANTS.variant,
      variant,
      KUMO_TOAST_DEFAULT_VARIANTS.variant
    ).classes
  );
}

/** Per-variant tint applied to the close button. */
export const TOAST_CLOSE_CLASSES = {
  success: 'text-kumo-success',
  error: 'text-kumo-danger',
  warning: 'text-kumo-warning',
  info: 'text-kumo-info',
};

/** Per-variant tint layer rendered behind the toast content. */
export const TOAST_BACKGROUND_CLASSES = {
  success: 'bg-kumo-success-tint/20',
  error: 'bg-kumo-danger-tint/50',
  warning: 'bg-kumo-warning-tint/50',
  info: 'bg-kumo-info-tint/50',
};

/** Default time (ms) before a toast auto-dismisses. */
export const KUMO_TOAST_DEFAULT_TIMEOUT = 5000;

/** Time (ms) an 'ending' toast stays mounted so the outro can finish. */
export const KUMO_TOAST_EXIT_MS = 260;
