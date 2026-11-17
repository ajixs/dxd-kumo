// Granular barrel for Sidebar (upstream: components/sidebar).
//
// `Sidebar` MUST be the compound namespace, not the bare root. The barrel
// (`src/lib/custom/index.js`) exports `sidebar-compound.js`, so `<Sidebar.Provider>`
// works there; re-exporting `SidebarRoot.svelte` here made every `Sidebar.*` part
// `undefined` through this path. Svelte renders `undefined` as nothing, so the
// whole sidebar disappeared with no error and no warning.
// Guarded by tests/granular-compound-parity.test.js.
import SidebarCompound, { SidebarRoot } from '../custom/sidebar-compound.js';

export { SidebarCompound as Sidebar };
export { SidebarRoot };
export { default as SidebarProvider } from '../custom/SidebarProvider.svelte';
export { default as SidebarHeader } from '../custom/SidebarHeader.svelte';
export { default as SidebarContent } from '../custom/SidebarContent.svelte';
export { default as SidebarFooter } from '../custom/SidebarFooter.svelte';
export { default as SidebarLoading } from '../custom/SidebarLoading.svelte';
export { default as SidebarGroup } from '../custom/SidebarGroup.svelte';
export { default as SidebarGroupLabel } from '../custom/SidebarGroupLabel.svelte';
export { default as SidebarMenu } from '../custom/SidebarMenu.svelte';
export { default as SidebarMenuItem } from '../custom/SidebarMenuItem.svelte';
export { default as SidebarMenuButton } from '../custom/SidebarMenuButton.svelte';
export { default as SidebarMenuBadge } from '../custom/SidebarMenuBadge.svelte';
export { default as SidebarMenuSub } from '../custom/SidebarMenuSub.svelte';
export { default as SidebarMenuSubItem } from '../custom/SidebarMenuSubItem.svelte';
export { default as SidebarMenuSubButton } from '../custom/SidebarMenuSubButton.svelte';
export { default as SidebarSeparator } from '../custom/SidebarSeparator.svelte';
export { default as SidebarTrigger } from '../custom/SidebarTrigger.svelte';
export { default as SidebarClose } from '../custom/SidebarClose.svelte';
export { default as SidebarRail } from '../custom/SidebarRail.svelte';
export { default as SidebarResizeHandle } from '../custom/SidebarResizeHandle.svelte';
export { default as SidebarPanelIcon } from '../custom/SidebarPanelIcon.svelte';
export { default as SidebarMenuChevron } from '../custom/SidebarMenuChevron.svelte';
export { default as SidebarCollapsible } from '../custom/SidebarCollapsible.svelte';
export { default as SidebarCollapsibleTrigger } from '../custom/SidebarCollapsibleTrigger.svelte';
export { default as SidebarCollapsibleContent } from '../custom/SidebarCollapsibleContent.svelte';
export { default as SidebarSlidingViews } from '../custom/SidebarSlidingViews.svelte';
export { default as SidebarSlidingView } from '../custom/SidebarSlidingView.svelte';
export { useSidebar } from '../custom/sidebar-context.svelte.js';
export {
  KUMO_SIDEBAR_VARIANTS,
  KUMO_SIDEBAR_DEFAULT_VARIANTS,
  KUMO_SIDEBAR_STYLING,
} from '../custom/sidebar-variants.js';
