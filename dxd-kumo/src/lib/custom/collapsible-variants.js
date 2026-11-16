// Variants for Collapsible components
// Empty variants object — Collapsible uses bits-ui base styles
// with kumo-specific className overrides

export const KUMO_COLLAPSIBLE_VARIANTS = {};

export const KUMO_COLLAPSIBLE_DEFAULT_VARIANTS = {};

// Shared by DefaultPanel and docs-only custom panels so every live example
// uses the same height/opacity timing (1:1 with the upstream panel class,
// which animates `--collapsible-panel-height` + opacity).
export const COLLAPSIBLE_PANEL_TRANSITION_CLASS =
  // The height var falls back to bits-ui's own measurement. `DefaultPanel` also
  // publishes `--collapsible-panel-height` (it adds the wrapper margins), but a
  // bare `Panel` only has bits-ui's value, and referencing the Base UI name alone
  // resolved to nothing — the panel then had no height transition at all.
  'h-[var(--collapsible-panel-height,var(--bits-collapsible-content-height,auto))] overflow-hidden transition-[height,opacity] duration-100 ease-out data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 [&[hidden]:not([hidden="until-found"])]:hidden';
