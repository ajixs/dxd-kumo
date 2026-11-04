// Variants for Collapsible components
// Empty variants object — Collapsible uses bits-ui base styles
// with kumo-specific className overrides

export const KUMO_COLLAPSIBLE_VARIANTS = {};

export const KUMO_COLLAPSIBLE_DEFAULT_VARIANTS = {};

// Shared by DefaultPanel and docs-only custom panels so every live example
// uses the same height/opacity timing.
export const COLLAPSIBLE_PANEL_TRANSITION_CLASS =
  'grid overflow-hidden transition-[grid-template-rows,opacity] duration-[250ms] ease-[ease] data-[state=closed]:grid-rows-[0fr] data-[state=closed]:opacity-0 data-[state=open]:grid-rows-[1fr] data-[state=open]:opacity-100 data-starting-style:grid-rows-[0fr] data-starting-style:opacity-0 data-ending-style:grid-rows-[0fr] data-ending-style:opacity-0 [&[hidden]:not([hidden="until-found"])]:hidden';
