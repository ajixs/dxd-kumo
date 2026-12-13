// Port of Kumo banner variant definitions (upstream: banner/banner.tsx and
// banner/banner-action.tsx), plus the banner→action context key.
import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

/** Structural base styles applied to all banners; size-specific spacing/alignment lives in `KUMO_BANNER_VARIANTS.size`. */
export const KUMO_BANNER_BASE_STYLES = 'flex w-full';

/** Banner variant definitions mapping style options to their Tailwind classes and descriptions. */
export const KUMO_BANNER_VARIANTS = {
  variant: {
    default: {
      classes: 'bg-kumo-info-tint text-kumo-info',
      iconClasses: 'fill-kumo-info',
      description: 'Informational banner for general messages',
    },
    alert: {
      classes: 'bg-kumo-warning-tint text-kumo-warning',
      iconClasses: 'fill-kumo-warning',
      description: 'Warning banner for cautionary messages',
    },
    error: {
      classes: 'bg-kumo-danger-tint text-kumo-danger',
      iconClasses: 'fill-kumo-danger',
      description: 'Error banner for critical issues',
    },
    secondary: {
      classes: 'bg-kumo-contrast/5 text-kumo-default/70',
      iconClasses: 'fill-kumo-interact',
      description: 'Neutral banner for secondary messages',
    },
  },
  size: {
    base: {
      classes: 'items-start gap-3 rounded-lg px-4 py-3 text-base',
      description: 'Default banner size',
    },
    sm: {
      classes: 'items-center gap-2 rounded-md px-3 py-2 text-sm',
      description: 'Compact banner for dialogs and tight spaces',
    },
  },
};

export const KUMO_BANNER_DEFAULT_VARIANTS = {
  variant: 'default',
  size: 'base',
};

/**
 * Per-size render-site classes not carried by `bannerVariants` (which only emits
 * the container classes). `row` is the title↔action flex gap, `icon` the icon
 * wrapper height, `description` the description text size, and `action` the size
 * that child `Banner.Action`s inherit via the banner action context.
 */
export const BANNER_SIZE_PARTS = {
  base: {
    row: 'gap-3',
    icon: 'h-5 w-5 [&>svg]:h-full [&>svg]:w-full',
    description: 'text-sm',
    action: 'sm',
  },
  sm: {
    row: 'gap-2',
    icon: 'h-[1.125rem] w-[1.125rem] [&>svg]:h-full [&>svg]:w-full',
    description: 'text-sm',
    action: 'xs',
  },
};

/**
 * Svelte context key that propagates the banner's variant and action size to
 * `Banner.Action` children so each CTA can self-style without prop drilling:
 * - `variant` — selects the matching accent color.
 * - `size` — a compact `size="sm"` banner renders actions at `"xs"`, and a
 *   `"base"` banner renders them at `"sm"`.
 */
export const BANNER_ACTION_CONTEXT_KEY = 'kumo-banner-action-context';

/** Per-banner-variant colors passed to the underlying `Button`. */
export const BANNER_ACTION_ACCENTS = {
  default: {
    accent: 'var(--color-kumo-info)',
    secondary:
      'text-inherit ring-kumo-info/50 fill-kumo-info hover:!text-inherit hover:!ring-kumo-info/50 hover:bg-kumo-info/10',
    ghost: 'text-inherit fill-kumo-info hover:bg-kumo-info/10',
  },
  alert: {
    accent: 'var(--color-kumo-warning)',
    secondary:
      'text-inherit ring-kumo-warning/50 fill-kumo-warning hover:!text-inherit hover:!ring-kumo-warning/50 hover:bg-kumo-warning/10',
    ghost: 'text-inherit fill-kumo-warning hover:bg-kumo-warning/10',
  },
  error: {
    accent: 'var(--color-kumo-danger)',
    secondary:
      'text-inherit ring-kumo-danger/50 fill-kumo-danger hover:!text-inherit hover:!ring-kumo-danger/50 hover:bg-kumo-danger/10',
    ghost: 'text-inherit fill-kumo-danger hover:bg-kumo-danger/10',
  },
  secondary: {
    accent: 'var(--color-neutral-700, oklch(37.1% 0 0))',
    secondary:
      'text-inherit ring-kumo-focus/20 fill-kumo-subtle hover:!text-inherit hover:!ring-kumo-focus/20 hover:bg-kumo-contrast/10',
    ghost: 'text-inherit fill-kumo-subtle hover:bg-kumo-contrast/10',
  },
};

/** Inline CSS custom properties that drive the primary CTA accent gradient. */
export function bannerActionAccentVars(accent) {
  return {
    '--kumo-button-emphasis-ring': `color-mix(in oklch, ${accent}, black 10%)`,
    '--kumo-button-emphasis-bg': `color-mix(in oklch, ${accent}, white 30%)`,
    '--kumo-button-emphasis-gradient-start': `color-mix(in oklch, ${accent}, white 15%)`,
    '--kumo-button-emphasis-gradient-end': accent,
  };
}

/**
 * Build the banner container classes for the given variant and size
 * (port of the upstream `bannerVariants` helper).
 */
export function bannerVariants({
  variant = KUMO_BANNER_DEFAULT_VARIANTS.variant,
  size = KUMO_BANNER_DEFAULT_VARIANTS.size,
} = {}) {
  const resolvedVariant = resolveVariant(
    KUMO_BANNER_VARIANTS.variant,
    variant,
    KUMO_BANNER_DEFAULT_VARIANTS.variant
  );
  const resolvedSize = resolveVariant(
    KUMO_BANNER_VARIANTS.size,
    size,
    KUMO_BANNER_DEFAULT_VARIANTS.size
  );

  return cn(
    // Structural base styles (exported as KUMO_BANNER_BASE_STYLES for Figma plugin)
    KUMO_BANNER_BASE_STYLES,
    // Apply variant styles from KUMO_BANNER_VARIANTS
    resolvedVariant.classes,
    // Apply size styles (spacing / radius / text) from KUMO_BANNER_VARIANTS
    resolvedSize.classes
  );
}
