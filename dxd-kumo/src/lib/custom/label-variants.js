// Label variants — source: label.tsx (KUMO_LABEL_VARIANTS kosong, labelVariants).
export const KUMO_LABEL_VARIANTS = {
  // Label currently has no variant options but structure is ready for future additions
};

export const KUMO_LABEL_DEFAULT_VARIANTS = {};

export function labelVariants(_props = {}) {
  return 'm-0 text-base font-medium text-kumo-default';
}

export function labelContentVariants() {
  return 'inline-flex items-center gap-1';
}
