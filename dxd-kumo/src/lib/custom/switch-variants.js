/** Switch variant definitions mapping size/variant names to Tailwind classes. */
import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

/** Switch size and variant definitions mapping names to their Tailwind classes. */
export const KUMO_SWITCH_VARIANTS = {
  size: {
    sm: { classes: 'h-5.5 w-8.5', description: 'Small switch for compact UIs' },
    base: { classes: 'h-6.5 w-10.5', description: 'Default switch size' },
    lg: { classes: 'h-7.5 w-12.5', description: 'Large switch for prominent toggles' },
  },
  variant: {
    default: { classes: '', description: 'Default switch with squircle shape and brand blue color' },
    neutral: { classes: '', description: 'Monochrome switch with squircle shape for subtle toggles' },
  },
};

export const KUMO_SWITCH_DEFAULT_VARIANTS = {
  size: 'base',
  variant: 'default',
};

/** Resolve the merged size + variant classes (upstream `switchVariants`). */
export function switchVariants({
  size = KUMO_SWITCH_DEFAULT_VARIANTS.size,
  variant = KUMO_SWITCH_DEFAULT_VARIANTS.variant,
} = {}) {
  const sizeConfig = resolveVariant(KUMO_SWITCH_VARIANTS.size, size, KUMO_SWITCH_DEFAULT_VARIANTS.size);
  const variantConfig = resolveVariant(KUMO_SWITCH_VARIANTS.variant, variant, KUMO_SWITCH_DEFAULT_VARIANTS.variant);
  return cn(sizeConfig.classes, variantConfig.classes);
}
