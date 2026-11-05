// Compound (namespace) surface for the Tabs family, so both entry points
// expose the Svelte-idiomatic API used throughout the docs:
//
//   <Tabs.Root>
//     <Tabs.List>
//       <Tabs.Trigger value="a">A</Tabs.Trigger>
//       <Tabs.Indicator variant="segmented" />
//     </Tabs.List>
//     <Tabs.Content value="a">…</Tabs.Content>
//   </Tabs.Root>
//
// `Object.assign` onto the root component is the proven, compiler-safe way to
// build a member namespace in Svelte 5 — the same object stays a component
// (callable / renderable as `<Tabs …>`), with the parts attached as static
// members. Member access in markup (`<Tabs.Content>`) resolves to those
// members at compile time.

import TabsRoot from './TabsRoot.svelte';
import TabsList from './TabsList.svelte';
import TabsTrigger from './TabsTrigger.svelte';
import TabsContent from './TabsContent.svelte';
import TabsIndicator from './TabsIndicator.svelte';

export { tabsVariants, KUMO_TABS_VARIANTS, KUMO_TABS_DEFAULT_VARIANTS, isTabsVariant } from './tabs-variants.js';

const Tabs = Object.assign(TabsRoot, {
  Root: TabsRoot,
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
  Indicator: TabsIndicator,
});

export default Tabs;
export { Tabs };
export {
  TabsRoot as Root,
  TabsList as List,
  TabsTrigger as Trigger,
  TabsContent as Content,
  TabsIndicator as Indicator,
};
