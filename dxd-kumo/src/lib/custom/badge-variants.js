// Badge style constants — parity upstream
// `packages/kumo/src/components/badge/badge.tsx`.
//
// `KUMO_BADGE_BASE_STYLES` is exported because upstream exports it (used by the
// Figma plugin). `KUMO_BADGE_VARIANTS` and `KUMO_BADGE_DOT_COLORS` mirror the
// objects Badge.svelte applies, so consumers can read the exact class strings.

export const KUMO_BADGE_BASE_STYLES =
  'inline-flex w-fit flex-none shrink-0 items-center justify-self-start gap-1 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap [a:hover_&]:ring [a:hover_&]:ring-current';

export const KUMO_BADGE_VARIANTS = {
  variant: {
    primary: { classes: 'bg-kumo-badge-inverted text-kumo-badge-inverted', description: 'Primary badge' },
    secondary: { classes: 'bg-kumo-fill text-kumo-badge-neutral-subtle', description: 'Secondary badge' },
    error: { classes: 'bg-kumo-danger-tint text-kumo-danger', description: 'Error badge' },
    warning: { classes: 'bg-kumo-warning-tint text-kumo-warning', description: 'Warning badge' },
    success: { classes: 'bg-kumo-success-tint text-kumo-success', description: 'Success badge' },
    destructive: { classes: 'bg-kumo-badge-red text-white', description: 'Destructive badge' },
    info: { classes: 'bg-kumo-info-tint text-kumo-info', description: 'Info badge' },
    beta: { classes: 'border border-dashed border-kumo-brand bg-transparent text-kumo-link', description: 'Beta badge' },
    outline: { classes: 'border border-kumo-fill bg-kumo-base text-kumo-default', description: 'Outline badge' },
    red: { classes: 'bg-kumo-badge-red text-white', description: 'Red badge' },
    green: { classes: 'bg-kumo-badge-green text-white', description: 'Green badge' },
    neutral: { classes: 'bg-kumo-badge-neutral text-white', description: 'Neutral badge' },
    orange: { classes: 'bg-kumo-badge-orange text-black', description: 'Orange badge' },
    purple: { classes: 'bg-kumo-badge-purple text-white', description: 'Purple badge' },
    teal: { classes: 'bg-kumo-badge-teal text-white', description: 'Teal badge' },
    'teal-subtle': { classes: 'bg-kumo-badge-teal-subtle text-kumo-badge-teal-subtle', description: 'Subtle teal badge' },
    blue: { classes: 'bg-kumo-badge-blue text-white', description: 'Blue badge' },
  },
  appearance: {
    filled: { classes: '', description: 'Filled badge with background color (default)' },
    dot: { classes: 'gap-1.5 bg-transparent text-kumo-default ring ring-kumo-hairline', description: 'Outlined badge with a colored circle dot indicating status' },
  },
};

/** Dot colours per variant (upstream `dotColor`). */
export const KUMO_BADGE_DOT_COLORS = {
  success: 'bg-kumo-success',
  warning: 'bg-kumo-badge-orange',
  error: 'bg-kumo-badge-red',
  neutral: 'bg-kumo-badge-neutral',
};

export const KUMO_BADGE_DEFAULT_VARIANTS = { variant: 'primary', appearance: 'filled' };
