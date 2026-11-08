export const INPUT_GROUP_SIZE = {
  xs: {
    inputOuter: "px-1.5",
    addonOuterStart: "pl-1.5",
    addonOuterEnd: "pr-1.5",
    addonButtonOuterStart: "pl-1",
    addonButtonOuterEnd: "pr-1",
    suffixPad: "pr-1.5",
    fontSize: "text-xs",
    iconSize: 10,
  },
  sm: {
    inputOuter: "px-2",
    addonOuterStart: "pl-1.5",
    addonOuterEnd: "pr-1.5",
    addonButtonOuterStart: "pl-1",
    addonButtonOuterEnd: "pr-1",
    suffixPad: "pr-2",
    fontSize: "text-xs",
    iconSize: 13,
  },
  base: {
    inputOuter: "px-3",
    addonOuterStart: "pl-2",
    addonOuterEnd: "pr-2",
    addonButtonOuterStart: "pl-1",
    addonButtonOuterEnd: "pr-1",
    suffixPad: "pr-3",
    fontSize: "text-base",
    iconSize: 18,
  },
  lg: {
    inputOuter: "px-4",
    addonOuterStart: "pl-2.5",
    addonOuterEnd: "pr-2.5",
    addonButtonOuterStart: "pl-1.5",
    addonButtonOuterEnd: "pr-0.5",
    suffixPad: "pr-4",
    fontSize: "text-base",
    iconSize: 20,
  },
};

export const INPUT_GROUP_HAS_CLASSES = {
  xs: "has-[[data-slot=input-group-addon-start]]:[&_input]:pl-1 has-[[data-slot=input-group-addon-end]]:[&_input]:pr-1",
  sm: "has-[[data-slot=input-group-addon-start]]:[&_input]:pl-1.5 has-[[data-slot=input-group-addon-end]]:[&_input]:pr-1.5",
  base: "has-[[data-slot=input-group-addon-start]]:[&_input]:pl-2 has-[[data-slot=input-group-addon-end]]:[&_input]:pr-2",
  lg: "has-[[data-slot=input-group-addon-start]]:[&_input]:pl-2.5 has-[[data-slot=input-group-addon-end]]:[&_input]:pr-2.5",
};

export const COMPACT_BUTTON_SIZE = {
  xs: "xs",
  sm: "xs",
  base: "sm",
  lg: "base",
};

export const INPUT_GROUP_SIZES = ["xs", "sm", "base", "lg"];

export const KUMO_INPUT_GROUP_VARIANTS = {
  size: {
    xs: { classes: "h-6 text-xs", description: "Extra small size." },
    sm: { classes: "h-7 text-xs", description: "Small size." },
    base: { classes: "h-9 text-base", description: "Default size." },
    lg: { classes: "h-11 text-base", description: "Large size." },
  },
};

export const KUMO_INPUT_GROUP_DEFAULT_VARIANTS = {
  size: "base",
};

/** Shared border/radius set for the container zone in hybrid mode. */
export const INPUT_GROUP_ZONE_CLASSES =
  "border border-kumo-line rounded-none first:rounded-l-[inherit] last:rounded-r-[inherit] not-first:-ml-px";

/**
 * Class string for each focus mode on the group root.
 * `container` clips children and owns one shared focus ring.
 * `individual` disables the shared ring so every child paints its own border.
 * `hybrid` keeps a visible group border while child buttons paint their own.
 */
export const INPUT_GROUP_MODE_CLASSES = {
  container: "overflow-hidden focus-within:ring-[1.5px] focus-within:ring-kumo-focus/50 has-focus-visible:outline-hidden",
  individual: "isolate overflow-visible shadow-none ring-0",
  // In hybrid mode the container zone (see InputGroup.svelte) owns the
  // border; the root itself stays border-less like individual mode.
  hybrid: "isolate overflow-visible shadow-none ring-0",
};
