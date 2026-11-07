// SensitiveInput variants — 1:1 dari sensitive-input.tsx (re-export input variants).
// upstream: export const KUMO_SENSITIVE_INPUT_VARIANTS = KUMO_INPUT_VARIANTS;
export {
  KUMO_INPUT_VARIANTS as KUMO_SENSITIVE_INPUT_VARIANTS,
  inputVariants,
} from './input-variants.js';

export const KUMO_SENSITIVE_INPUT_DEFAULT_VARIANTS = {
  size: 'base',
  variant: 'default',
};
