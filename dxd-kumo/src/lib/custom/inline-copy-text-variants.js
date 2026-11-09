// InlineCopyText variants — 1:1 from inline-copy-text.tsx.
//
// InlineCopyText has no visual variants. The required exports are kept for the
// Kumo variant standard.

/** Feedback window (ms) the check icon stays visible after a copy. */
export const COPIED_FEEDBACK_MS = 1500;

/** InlineCopyText has no visual variants. */
export const KUMO_INLINE_COPY_TEXT_VARIANTS = {};

export const KUMO_INLINE_COPY_TEXT_DEFAULT_VARIANTS = {};

/** Base classes shared by every InlineCopyText. */
export const KUMO_INLINE_COPY_TEXT_STYLING = {
  baseClasses:
    'group/inline-copy flex min-w-0 max-w-full cursor-pointer items-center gap-1 rounded-xs border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kumo-brand',
};
