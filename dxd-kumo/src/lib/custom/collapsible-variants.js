// Variants for Collapsible components
// Empty variants object — Collapsible uses bits-ui base styles
// with kumo-specific className overrides

export const KUMO_COLLAPSIBLE_VARIANTS = {};

export const KUMO_COLLAPSIBLE_DEFAULT_VARIANTS = {};

// Shared by DefaultPanel and docs-only custom panels so every live example
// uses the same height/opacity timing.
export const COLLAPSIBLE_PANEL_TRANSITION_CLASS =
  'h-[var(--bits-collapsible-content-height)] overflow-hidden will-change-[height,opacity] transition-[height,opacity] duration-200 ease-in-out data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 [&[hidden]:not([hidden="until-found"])]:hidden';
