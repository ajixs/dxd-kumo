// Compound (namespace) surface for the Collapsible family, so both entry points
// can expose the Svelte-idiomatic API used throughout the docs:
//
//   <Collapsible.Root>
//     <Collapsible.Trigger>…</Collapsible.Trigger>
//     <Collapsible.Panel>…</Collapsible.Panel>
//   </Collapsible.Root>
//
// `Object.assign` onto the root component is the proven, compiler-safe way to
// build a member namespace in Svelte 5 — the same object stays a component
// (callable / renderable as `<Collapsible …>`), with the parts attached as
// static members. Member access in markup (`<Collapsible.Trigger>`) resolves to
// those members at compile time.
import CollapsibleRoot from './Collapsible.svelte';
import CollapsibleTrigger from './CollapsibleTrigger.svelte';
import CollapsiblePanel from './CollapsiblePanel.svelte';
import CollapsibleDefaultTrigger from './CollapsibleDefaultTrigger.svelte';
import CollapsibleDefaultPanel from './CollapsibleDefaultPanel.svelte';

// `CollapsiblePanel` doubles as the `content` part; `CollapsibleContent` remains
// a backwards-compatible alias of the raw panel in both entry points.
const Collapsible = Object.assign(CollapsibleRoot, {
  Root: CollapsibleRoot,
  Trigger: CollapsibleTrigger,
  Panel: CollapsiblePanel,
  DefaultTrigger: CollapsibleDefaultTrigger,
  DefaultPanel: CollapsibleDefaultPanel,
});

export default Collapsible;
export {
  CollapsibleRoot as Root,
  CollapsibleTrigger as Trigger,
  CollapsiblePanel as Panel,
  CollapsibleDefaultTrigger as DefaultTrigger,
  CollapsibleDefaultPanel as DefaultPanel,
};
