// Granular export: `import { Tabs } from '@dxd/kumo/components/tabs'`.
// The same imports keep the compound namespace intact.
import Tabs from '../custom/tabs-compound.js';
import TabsRoot from '../custom/TabsRoot.svelte';
import TabsList from '../custom/TabsList.svelte';
import TabsTrigger from '../custom/TabsTrigger.svelte';
import TabsContent from '../custom/TabsContent.svelte';
import TabsIndicator from '../custom/TabsIndicator.svelte';

export {
  Tabs,
  TabsRoot as Root,
  TabsList as List,
  TabsTrigger as Trigger,
  TabsContent as Content,
  TabsIndicator as Indicator,
};
export { tabsVariants, KUMO_TABS_VARIANTS, KUMO_TABS_DEFAULT_VARIANTS, isTabsVariant } from '../custom/tabs-variants.js';
