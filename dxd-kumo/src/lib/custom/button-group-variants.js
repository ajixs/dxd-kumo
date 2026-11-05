// ButtonGroup has no visual variants — it is a horizontal layout wrapper.
// The variants exports are kept for the Kumo variant standard.

import { cn } from '../../utils/cn.js';

/** @type {Record<never, never>} */
export const KUMO_BUTTON_GROUP_VARIANTS = {};

/** @type {Record<never, never>} */
export const KUMO_BUTTON_GROUP_DEFAULT_VARIANTS = {};

/** Base classes shared by every ButtonGroup. */
export const KUMO_BUTTON_GROUP_STYLING = {
  baseClasses: cn(
    // `isolate` keeps child z-index changes contained; `w-max` shrinks the
    // group to its content so it doesn't stretch across its container.
    'relative isolate inline-flex w-max flex-row',
    // Give every child a stacking context so keyboard-focused controls can
    // lift above the adjacent seam, including tooltip-wrapped buttons.
    '[&>*]:relative [&>*:focus-visible]:z-10 [&>*:has(:focus-visible)]:z-10',
    // Each kumo Button carries its own `shadow-xs`. Inside a group those
    // shadows overlap at the seams and make the middle button look elevated /
    // boxed. Drop the per-button shadows so the group reads as one flat,
    // uniform control (the shared rings provide all the definition needed).
    '[&>*>:is(button,a)]:shadow-none [&>:is(button,a)]:shadow-none',
    // Join controls by child position rather than element type so mixed Button
    // and LinkButton groups retain the correct outer corners. The one-level
    // descendant selectors support Button's tooltip wrapper.
    '[&>*:not(:first-child):is(button,a)]:rounded-s-none',
    '[&>*:is(button,a):has(~_:is(button,a))]:rounded-e-none',
    '[&>*:not(:first-child)>:is(button,a)]:rounded-s-none',
    '[&>*:not(:last-child)>:is(button,a)]:rounded-e-none',
    // Overlap borders/rings by 1px so adjacent buttons share a single seam
    // instead of doubling up to a 2px line. Logical utilities support RTL.
    '[&>*:not(:first-child)]:-ms-px',
  ),
};
