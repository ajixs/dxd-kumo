// Compound (namespace) surface for the Sidebar family, so both entry points can
// expose the Svelte-idiomatic API used throughout the docs:
//
//   <Sidebar.Provider>
//     <Sidebar>
//       <Sidebar.Content>…</Sidebar.Content>
//       <Sidebar.Footer><Sidebar.Trigger /></Sidebar.Footer>
//     </Sidebar>
//   </Sidebar.Provider>
//
// `Object.assign` onto the root component is the proven, compiler-safe way to
// build a member namespace in Svelte 5 — the same object stays a component
// (renderable as `<Sidebar …>`), with the parts attached as static members.
import SidebarRoot from './SidebarRoot.svelte';
import SidebarProvider from './SidebarProvider.svelte';
import SidebarHeader from './SidebarHeader.svelte';
import SidebarContent from './SidebarContent.svelte';
import SidebarFooter from './SidebarFooter.svelte';
import SidebarLoading from './SidebarLoading.svelte';
import SidebarGroup from './SidebarGroup.svelte';
import SidebarGroupLabel from './SidebarGroupLabel.svelte';
import SidebarMenu from './SidebarMenu.svelte';
import SidebarMenuItem from './SidebarMenuItem.svelte';
import SidebarMenuButton from './SidebarMenuButton.svelte';
import SidebarMenuBadge from './SidebarMenuBadge.svelte';
import SidebarMenuSub from './SidebarMenuSub.svelte';
import SidebarMenuSubItem from './SidebarMenuSubItem.svelte';
import SidebarMenuSubButton from './SidebarMenuSubButton.svelte';
import SidebarSeparator from './SidebarSeparator.svelte';
import SidebarTrigger from './SidebarTrigger.svelte';
import SidebarClose from './SidebarClose.svelte';
import SidebarRail from './SidebarRail.svelte';
import SidebarResizeHandle from './SidebarResizeHandle.svelte';
import SidebarPanelIcon from './SidebarPanelIcon.svelte';
import SidebarMenuChevron from './SidebarMenuChevron.svelte';
import SidebarCollapsible from './SidebarCollapsible.svelte';
import SidebarCollapsibleTrigger from './SidebarCollapsibleTrigger.svelte';
import SidebarCollapsibleContent from './SidebarCollapsibleContent.svelte';
import SidebarSlidingViews from './SidebarSlidingViews.svelte';
import SidebarSlidingView from './SidebarSlidingView.svelte';

const Sidebar = Object.assign(SidebarRoot, {
  Root: SidebarRoot,
  Provider: SidebarProvider,
  Header: SidebarHeader,
  Content: SidebarContent,
  Footer: SidebarFooter,
  Loading: SidebarLoading,
  Group: SidebarGroup,
  GroupLabel: SidebarGroupLabel,
  Menu: SidebarMenu,
  MenuItem: SidebarMenuItem,
  MenuButton: SidebarMenuButton,
  MenuBadge: SidebarMenuBadge,
  MenuSub: SidebarMenuSub,
  MenuSubItem: SidebarMenuSubItem,
  MenuSubButton: SidebarMenuSubButton,
  Separator: SidebarSeparator,
  Trigger: SidebarTrigger,
  Close: SidebarClose,
  Rail: SidebarRail,
  ResizeHandle: SidebarResizeHandle,
  PanelIcon: SidebarPanelIcon,
  MenuChevron: SidebarMenuChevron,
  Collapsible: SidebarCollapsible,
  CollapsibleTrigger: SidebarCollapsibleTrigger,
  CollapsibleContent: SidebarCollapsibleContent,
  SlidingViews: SidebarSlidingViews,
  SlidingView: SidebarSlidingView,
});

export default Sidebar;
export {
  SidebarRoot,
  SidebarProvider,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarLoading,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarSeparator,
  SidebarTrigger,
  SidebarClose,
  SidebarRail,
  SidebarResizeHandle,
  SidebarPanelIcon,
  SidebarMenuChevron,
  SidebarCollapsible,
  SidebarCollapsibleTrigger,
  SidebarCollapsibleContent,
  SidebarSlidingViews,
  SidebarSlidingView,
};
export { useSidebar } from './sidebar-context.svelte.js';
export {
  KUMO_SIDEBAR_VARIANTS,
  KUMO_SIDEBAR_DEFAULT_VARIANTS,
  KUMO_SIDEBAR_STYLING,
} from './sidebar-variants.js';
