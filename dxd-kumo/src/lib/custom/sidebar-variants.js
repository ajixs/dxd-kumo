// Sidebar variants — 1:1 with upstream sidebar.tsx `KUMO_SIDEBAR_VARIANTS`.
// Upstream ships empty `classes` for every variant: the visual differences live
// in the root component's conditional class strings, not in a variant table, so
// this file keeps the same shape (variant/description) for API parity.

export const KUMO_SIDEBAR_VARIANTS = {
  variant: {
    sidebar: {
      classes: '',
      description: 'Standard sidebar with border separator',
    },
    floating: {
      classes: '',
      description: 'Floating sidebar with shadow and rounded corners',
    },
    inset: {
      classes: '',
      description: 'Inset sidebar within the content area',
    },
  },
  collapsible: {
    icon: {
      classes: '',
      description: 'Collapses to show icons only',
    },
    offcanvas: {
      classes: '',
      description: 'Slides off screen when collapsed',
    },
    none: {
      classes: '',
      description: 'Cannot be collapsed',
    },
  },
  side: {
    left: {
      classes: '',
      description: 'Left-aligned sidebar',
    },
    right: {
      classes: '',
      description: 'Right-aligned sidebar',
    },
  },
};

export const KUMO_SIDEBAR_DEFAULT_VARIANTS = {
  variant: 'sidebar',
  collapsible: 'icon',
  side: 'left',
};

export const KUMO_SIDEBAR_STYLING = {
  width: {
    expanded: '16.25rem',
    icon: '57px',
  },
  mobile: {
    breakpoint: 768,
  },
};

// Layout/behaviour constants (upstream `Constants` block).
export const SIDEBAR_WIDTH = '16.25rem';
export const SIDEBAR_WIDTH_ICON = '57px';
export const SIDEBAR_EASING = 'cubic-bezier(0.77, 0, 0.175, 1)';
export const SIDEBAR_ANIMATION_DURATION_MS = 250;
export const TRANSITION_FALLBACK_GRACE_MS = 50;
export const MOBILE_BREAKPOINT = 768;
export const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const DEFAULT_WIDTH_PX = 256;
export const MIN_WIDTH_PX = 200;
export const MAX_WIDTH_PX = 480;

// Upstream `SIDEBAR_LOADING_GROUPS`: each string is a label-width utility.
export const SIDEBAR_LOADING_GROUPS = [
  ['w-28', 'w-40', 'w-24'],
  ['w-24', 'w-36', 'w-32'],
];
