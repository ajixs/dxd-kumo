// Compound (namespace) surface for the Popover family, so both entry points
// expose the Svelte-idiomatic API used throughout the docs:
//
//   <Popover.Root>
//     <Popover.Trigger>Open</Popover.Trigger>
//     <Popover.Portal>
//       <Popover.Content>
//         <Popover.Title>Title</Popover.Title>
//         <Popover.Description>...</Popover.Description>
//         <Popover.Close>Close</Popover.Close>
//       </Popover.Content>
//     </Popover.Portal>
//   </Popover.Root>
//
// `Object.assign` onto the root component is the proven, compiler-safe way to
// build a member namespace in Svelte 5 — the same object stays a component
// (callable / renderable as `<Popover …>`), with the parts attached as static
// members. Member access in markup (`<Popover.Close>`) resolves to those
// members at compile time.

import PopoverRoot from './PopoverRoot.svelte';
import PopoverTrigger from './PopoverTrigger.svelte';
import PopoverContent from './PopoverContent.svelte';
import PopoverTitle from './PopoverTitle.svelte';
import PopoverDescription from './PopoverDescription.svelte';
import PopoverClose from './PopoverClose.svelte';
import PopoverArrow from './PopoverArrow.svelte';
import PopoverPortal from './PopoverPortal.svelte';
import PopoverBackdrop from './PopoverBackdrop.svelte';
import PopoverPositioner from './PopoverPositioner.svelte';
import PopoverPopup from './PopoverPopup.svelte';
import PopoverViewport from './PopoverViewport.svelte';

export { popoverVariants, KUMO_POPOVER_VARIANTS, KUMO_POPOVER_DEFAULT_VARIANTS } from './popover-variants.js';

const Popover = Object.assign(PopoverRoot, {
  Root: PopoverRoot,
  Trigger: PopoverTrigger,
  Portal: PopoverPortal,
  Backdrop: PopoverBackdrop,
  Positioner: PopoverPositioner,
  Popup: PopoverPopup,
  Viewport: PopoverViewport,
  Content: PopoverContent,
  Title: PopoverTitle,
  Description: PopoverDescription,
  Close: PopoverClose,
  Arrow: PopoverArrow,
});

export default Popover;
export {
  PopoverRoot as Root,
  PopoverTrigger as Trigger,
  PopoverPortal as Portal,
  PopoverBackdrop as Backdrop,
  PopoverPositioner as Positioner,
  PopoverPopup as Popup,
  PopoverViewport as Viewport,
  PopoverContent as Content,
  PopoverTitle as Title,
  PopoverDescription as Description,
  PopoverClose as Close,
  PopoverArrow as Arrow,
};
