// TagInput variants — 1:1 from tag-input.tsx: an empty variant object (the
// error ring comes from inputVariants), plus baseClasses styling.
export const KUMO_TAG_INPUT_VARIANTS = {
  variant: {
    default: { classes: '', description: 'Default tag input appearance.' },
    error: { classes: '', description: 'Error state for validation failures.' },
  },
};

export const KUMO_TAG_INPUT_DEFAULT_VARIANTS = {
  variant: 'default',
};

export const KUMO_TAG_INPUT_STYLING = {
  baseClasses: 'flex flex-wrap items-center',
};