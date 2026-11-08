/**
 * SkeletonLine variant definitions (1:1 with upstream
 * KUMO_SKELETON_LINE_VARIANTS in loader/skeleton-line.tsx).
 */
export const KUMO_SKELETON_LINE_VARIANTS = {
  variant: {
    default: {
      classes: 'skeleton-line',
      description: 'Flat grey bar with a sliding shimmer',
    },
    sketch: {
      classes: 'relative h-2 w-(--skeleton-width)',
      description:
        'Wireframe-style bar: rounded fill with a sliding shimmer, a 1px outline, and construction strokes that overshoot each corner by 4px',
    },
  },
};

export const KUMO_SKELETON_LINE_DEFAULT_VARIANTS = {
  variant: 'default',
};
