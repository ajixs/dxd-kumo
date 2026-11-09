// Input variants — 1:1 from input.tsx (size: xs/sm/base/lg; variant: default/error).
import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

export const KUMO_INPUT_VARIANTS = {
  size: {
    xs: {
      classes: 'h-5 gap-1 rounded-sm px-1.5 text-xs',
      description: 'Extra small input for compact UIs',
    },
    sm: {
      classes: 'h-6.5 gap-1 rounded-md px-2 text-xs',
      description: 'Small input for secondary fields',
    },
    base: {
      classes: 'h-9 gap-1.5 rounded-lg px-3 text-base',
      description: 'Default input size',
    },
    lg: {
      classes: 'h-10 gap-2 rounded-lg px-4 text-base',
      description: 'Large input for prominent fields',
    },
  },
  variant: {
    default: {
      classes: 'focus:ring-kumo-focus/50 focus:ring-[1.5px]',
      description: 'Default input appearance',
    },
    error: {
      classes: '!ring-kumo-danger focus:ring-kumo-danger/50 focus:ring-[1.5px]',
      description: 'Error state for validation failures',
    },
  },
};

export const KUMO_INPUT_DEFAULT_VARIANTS = {
  size: 'base',
  variant: 'default',
};

/** Input classnames: base styles + size + variant + focus indicator. */
export function inputVariants({ variant = 'default', size = 'base', focusIndicator = false, parentFocusIndicator = false } = {}) {
  return cn(
    // Base styles; min-w-0 lets the input shrink inside narrow grid/flex
    // containers instead of overflowing them with its intrinsic width.
    'border-0 bg-kumo-control text-kumo-default ring ring-kumo-line outline-none focus:outline-hidden min-w-0',
    // Disabled state and placeholder styles (using vanilla CSS class for Chrome compatibility)
    'kumo-input-placeholder disabled:text-kumo-inactive',
    // Apply size styles from KUMO_INPUT_VARIANTS
    resolveVariant(KUMO_INPUT_VARIANTS.size, size, KUMO_INPUT_DEFAULT_VARIANTS.size).classes,
    // Apply variant styles from KUMO_INPUT_VARIANTS
    resolveVariant(KUMO_INPUT_VARIANTS.variant, variant, KUMO_INPUT_DEFAULT_VARIANTS.variant).classes,
    // Retain an outline when forced colors suppress the shared focus ring.
    parentFocusIndicator && 'has-focus-visible:outline-hidden',
    // Focus state handling (parent = wrapper like InputGroup, input.tsx parity)
    parentFocusIndicator &&
      (variant === 'error'
        ? 'focus-within:ring-[1.5px] focus-within:ring-kumo-danger/50'
        : 'focus-within:ring-[1.5px] focus-within:ring-kumo-focus/50'),
    focusIndicator &&
      (variant === 'error'
        ? 'focus:ring-[1.5px] focus:ring-kumo-danger/50'
        : 'focus:ring-[1.5px] focus:ring-kumo-focus/50'),
  );
}
