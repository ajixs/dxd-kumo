import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

/** Button variant definitions mapping shape, size, and variant names to their Tailwind classes. */
export const KUMO_BUTTON_VARIANTS = {
  shape: {
    base: {
      classes: '',
      description: 'Default rectangular button shape'
    },
    square: {
      classes: 'items-center justify-center p-0',
      description: 'Square button for icon-only actions'
    },
    circle: {
      classes: 'items-center justify-center p-0 rounded-full',
      description: 'Circular button for icon-only actions'
    }
  },
  size: {
    xs: {
      classes: 'h-5 gap-1 rounded-sm px-1.5 text-xs',
      description: 'Extra small button for compact UIs'
    },
    sm: {
      classes: 'h-6.5 gap-1 rounded-md px-2 text-xs',
      description: 'Small button for secondary actions'
    },
    base: {
      classes: 'h-9 gap-1.5 rounded-lg px-3 text-base',
      description: 'Default button size'
    },
    lg: {
      classes: 'h-10 gap-2 rounded-lg px-4 text-base',
      description: 'Large button for primary CTAs'
    }
  },
  compactSize: {
    xs: { classes: 'size-3.5' },
    sm: { classes: 'size-6.5' },
    base: { classes: 'size-9' },
    lg: { classes: 'size-10' }
  },
  variant: {
    primary: {
      classes:
        'relative overflow-hidden bg-(--kumo-button-emphasis-bg) !text-white ring ring-(--kumo-button-emphasis-ring) focus:ring-(--kumo-button-emphasis-ring) focus-visible:ring-(--kumo-button-emphasis-ring) active:ring-(--kumo-button-emphasis-ring) disabled:opacity-50',
      description: 'High-emphasis button for primary actions'
    },
    secondary: {
      classes:
        'bg-kumo-base !text-kumo-default ring not-disabled:hover:bg-kumo-tint disabled:bg-kumo-base/50 disabled:!text-kumo-default/70 ring-kumo-line data-[state=open]:bg-kumo-base',
      description: 'Default button style for most actions'
    },
    ghost: {
      classes: 'text-kumo-default hover:bg-kumo-tint shadow-none bg-inherit',
      description: 'Minimal button with no background'
    },
    destructive: {
      classes:
        'relative overflow-hidden bg-(--kumo-button-emphasis-bg) !text-white ring ring-(--kumo-button-emphasis-ring) focus:ring-(--kumo-button-emphasis-ring) focus-visible:ring-(--kumo-button-emphasis-ring) active:ring-(--kumo-button-emphasis-ring) disabled:opacity-50',
      description: 'Danger button for destructive actions like delete'
    },
    'secondary-destructive': {
      classes:
        'bg-kumo-base !text-kumo-danger ring not-disabled:hover:!text-kumo-danger not-disabled:hover:ring-kumo-danger/30 disabled:bg-kumo-base/50 disabled:!text-kumo-danger/70 ring-kumo-line data-[state=open]:bg-kumo-base',
      description:
        'Secondary button with destructive text for less prominent dangerous actions'
    },
    outline: {
      classes:
        'bg-transparent text-kumo-default ring ring-kumo-line transition-colors not-disabled:hover:text-kumo-strong not-disabled:hover:ring-kumo-focus/25',
      description: 'Bordered button with transparent background'
    }
  }
};

export const KUMO_BUTTON_DEFAULT_VARIANTS = {
  shape: 'base',
  size: 'base',
  variant: 'secondary'
};

export function buttonVariants({
  variant = KUMO_BUTTON_DEFAULT_VARIANTS.variant,
  size = KUMO_BUTTON_DEFAULT_VARIANTS.size,
  shape = KUMO_BUTTON_DEFAULT_VARIANTS.shape
} = {}) {
  const isCompactShape = shape === 'square' || shape === 'circle';

  return cn(
    // Base styles
    'group flex w-max shrink-0 items-center font-medium select-none',
    'border-0 shadow-xs',
    'focus:ring-kumo-focus/50 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-kumo-brand',
    'cursor-pointer',
    // Disabled state
    'disabled:cursor-not-allowed disabled:text-kumo-subtle',
    resolveVariant(KUMO_BUTTON_VARIANTS.size, size, KUMO_BUTTON_DEFAULT_VARIANTS.size).classes,
    resolveVariant(KUMO_BUTTON_VARIANTS.shape, shape, KUMO_BUTTON_DEFAULT_VARIANTS.shape).classes,
    isCompactShape &&
      resolveVariant(KUMO_BUTTON_VARIANTS.compactSize, size, KUMO_BUTTON_DEFAULT_VARIANTS.size).classes,
    resolveVariant(KUMO_BUTTON_VARIANTS.variant, variant, KUMO_BUTTON_DEFAULT_VARIANTS.variant).classes
  );
}

// Lowercase text sits below its line box's center, so lift the content row
// with bottom padding to optically center the text in the button.
const TEXT_LIFT_CLASSES = {
  xs: 'pb-px [--kumo-button-text-lift:0.5px]',
  sm: 'pb-px [--kumo-button-text-lift:0.5px]',
  base: 'pb-0.5 [--kumo-button-text-lift:1px]',
  lg: 'pb-0.5 [--kumo-button-text-lift:1px]'
};

// Icons carry built-in whitespace inside their viewBox, so trim the leading
// padding of icon + text buttons to optically match the trailing padding.
const ICON_LEADING_PADDING = {
  xs: 'pl-1',
  sm: 'pl-1.5',
  base: 'pl-2.5',
  lg: 'pl-3.5'
};

// Undo the lift for the icon so it stays centered. The icon is the first child
// of the flex row: the button itself, or the inner `span.relative` for
// emphasis variants.
const ICON_CENTER_CLASSES =
  '[&>svg:first-child]:translate-y-(--kumo-button-text-lift) [&>span.relative>svg:first-child]:translate-y-(--kumo-button-text-lift)';

export function getTextClasses(shape, size, hasIcon, hasText) {
  if (shape !== 'base' || !hasText) return undefined;
  return cn(
    TEXT_LIFT_CLASSES[size],
    hasIcon && [ICON_LEADING_PADDING[size], ICON_CENTER_CLASSES]
  );
}

const getEmphasisToken = (variant) => {
  if (variant === 'primary') return 'var(--color-kumo-brand)';
  if (variant === 'destructive') return 'var(--color-kumo-danger)';
  return undefined;
};

export function getEmphasisStyle(variant) {
  const token = getEmphasisToken(variant);
  if (!token) return undefined;

  const ring = `color-mix(in oklch, ${token}, black 10%)`;
  // Mixed toward BLACK, not white. The variant forces `!text-white`, so lightening
// the background destroys the contrast: measured 2.87:1 against the 4.5:1 WCAG AA
// minimum for body text. Toward black gives 5.76:1 and keeps the hue.
  const bg = `color-mix(in oklch, ${token}, black 10%)`;
  const gradientStart = `color-mix(in oklch, ${token}, black 4%)`;
  const gradientEnd = token;

  return {
    // Inline background directly (not via var): Svelte style objects
    // are passed as a string attribute, so these standard properties
    // guarantee the button isn't transparent.
    backgroundColor: bg,
    backgroundImage: `linear-gradient(to bottom, ${gradientStart}, ${gradientEnd})`,
    // Vars are kept for the ring + gradient overlay span + hover.
    '--kumo-button-emphasis-ring': ring,
    '--kumo-button-emphasis-bg': bg,
    '--kumo-button-emphasis-gradient-start': gradientStart,
    '--kumo-button-emphasis-gradient-end': gradientEnd
  };
}
