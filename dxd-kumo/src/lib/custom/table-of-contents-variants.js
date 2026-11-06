// TableOfContents variant definitions — 1:1 port of upstream
// `packages/kumo/src/components/table-of-contents/table-of-contents.tsx`.
// Presentational compound component: the only variant axis is the item
// `state` (default vs active section).

/** TableOfContents item state variant definitions. */
export const KUMO_TABLE_OF_CONTENTS_VARIANTS = {
  state: {
    default: {
      classes:
        "text-kumo-subtle hover:border-kumo-line hover:text-kumo-default hover:font-medium",
      description: "Inactive section link",
    },
    active: {
      classes: "border-kumo-brand font-medium text-kumo-default",
      description: "Currently visible / active section",
    },
  },
};

export const KUMO_TABLE_OF_CONTENTS_DEFAULT_VARIANTS = {
  state: "default",
};

/** Base classes every Item (and group label link) carries before state classes. */
export const KUMO_TABLE_OF_CONTENTS_ITEM_BASE =
  "block w-full truncate border-l-2 border-transparent py-0.5 pl-4 text-sm text-left no-underline";

/** Nested list classes used by `TableOfContents.Group`. */
export const KUMO_TABLE_OF_CONTENTS_NESTED_LIST_CLASSES =
  "flex flex-col gap-2 border-l-2 border-kumo-hairline [&>li>a]:pl-7 [&>li>button]:pl-7";

/**
 * Returns the merged item classes for a given state, mirroring the upstream
 * inline composition `ITEM_BASE + stateClasses`.
 */
export function tocVariants({ state = KUMO_TABLE_OF_CONTENTS_DEFAULT_VARIANTS.state } = {}) {
  const stateClasses = KUMO_TABLE_OF_CONTENTS_VARIANTS.state[state]?.classes
    ?? KUMO_TABLE_OF_CONTENTS_VARIANTS.state.default.classes;
  return {
    item: `${KUMO_TABLE_OF_CONTENTS_ITEM_BASE} ${stateClasses}`,
  };
}
