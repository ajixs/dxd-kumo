// Label variants — source: label.tsx (KUMO_LABEL_VARIANTS kosong, labelVariants).
export const KUMO_LABEL_VARIANTS = {
  // Label currently has no variant options but structure is ready for future additions
};

export const KUMO_LABEL_DEFAULT_VARIANTS = {
  variant: 'default',
};

export function labelVariants(props = {}) {
  const { variant } = props;
  return variant ? `text-${variant}` : '';
}

export function labelContentVariants() {
  return 'inline-flex items-center gap-1';
}
