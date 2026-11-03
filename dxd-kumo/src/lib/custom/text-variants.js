import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

/** Text variant and size definitions mapping names to their Tailwind classes. */
export const KUMO_TEXT_VARIANTS = {
  variant: {
    heading: {
      classes: 'text-lg font-semibold',
      description: 'Heading text (16px by default, 20px at large size)',
    },
    /** @deprecated Use `heading` and set `size` and `as` explicitly. */
    heading1: {
      classes: 'text-3xl font-semibold',
      description: 'Deprecated large heading for page titles; use heading instead',
    },
    /** @deprecated Use `heading` and set `size` and `as` explicitly. */
    heading2: {
      classes: 'text-2xl font-semibold',
      description: 'Deprecated medium heading for section titles; use heading instead',
    },
    /** @deprecated Use `heading` and set `size` and `as` explicitly. */
    heading3: {
      classes: 'text-lg font-semibold',
      description: 'Deprecated small heading for subsections; use heading instead',
    },
    body: {
      classes: 'text-kumo-default',
      description: 'Default body text',
    },
    secondary: {
      classes: 'text-kumo-subtle',
      description: 'Muted text for secondary information',
    },
    success: {
      classes: 'text-kumo-link',
      description: 'Success state text',
    },
    error: {
      classes: 'text-kumo-danger',
      description: 'Error state text',
    },
    mono: {
      classes: 'font-mono',
      description: 'Monospace text for code',
    },
    'mono-secondary': {
      classes: 'font-mono text-kumo-subtle',
      description: 'Muted monospace text',
    },
  },
  size: {
    xs: { classes: 'text-xs/[inherit]', description: 'Extra small text' },
    sm: { classes: 'text-sm/[inherit]', description: 'Small text' },
    base: { classes: 'text-base/[inherit]', description: 'Default text size' },
    lg: { classes: 'text-lg/[inherit]', description: 'Large text' },
  },
};

export const KUMO_TEXT_DEFAULT_VARIANTS = {
  variant: 'body',
  size: 'base',
};

const DEPRECATED_HEADING_VARIANTS = ['heading1', 'heading2', 'heading3'];

function isDeprecatedHeadingVariant(variant) {
  return DEPRECATED_HEADING_VARIANTS.includes(variant);
}

export function resolveTextSizeClasses(variant, size) {
  if (variant === 'heading') {
    return size === 'lg' ? 'text-xl' : '';
  }
  if (isDeprecatedHeadingVariant(variant)) {
    return '';
  }
  if (['mono', 'mono-secondary'].includes(variant)) {
    // Monospace fonts need to be 1pt smaller than body text to optically match.
    return size === 'lg'
      ? KUMO_TEXT_VARIANTS.size.base.classes
      : KUMO_TEXT_VARIANTS.size.sm.classes;
  }
  return resolveVariant(KUMO_TEXT_VARIANTS.size, size, KUMO_TEXT_DEFAULT_VARIANTS.size).classes;
}

export function textVariants({ variant = KUMO_TEXT_DEFAULT_VARIANTS.variant, size = KUMO_TEXT_DEFAULT_VARIANTS.size } = {}) {
  return cn(
    resolveVariant(KUMO_TEXT_VARIANTS.variant, variant, KUMO_TEXT_DEFAULT_VARIANTS.variant).classes,
    resolveTextSizeClasses(variant, size)
  );
}

/** Resolve the HTML element: explicit `as` wins, mono/heading default to span, body to p. */
export function resolveTextElement(variant, as) {
  if (as) return as;
  if (['mono', 'mono-secondary'].includes(variant)) return 'span';
  if (variant === 'heading' || isDeprecatedHeadingVariant(variant)) return 'span';
  return 'p';
}

export function isCopyVariant(variant) {
  return ['body', 'secondary', 'success', 'error'].includes(variant);
}
