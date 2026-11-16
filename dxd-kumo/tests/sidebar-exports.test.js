import { describe, it, expect } from 'vitest';
import {
  Sidebar,
  SidebarProvider, SidebarRoot, SidebarHeader, SidebarContent, SidebarFooter,
  SidebarLoading, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem,
  SidebarMenuButton, SidebarMenuBadge, SidebarMenuSub, SidebarMenuSubItem,
  SidebarMenuSubButton, SidebarSeparator, SidebarTrigger, SidebarClose,
  SidebarRail, SidebarResizeHandle, SidebarPanelIcon, SidebarMenuChevron,
  SidebarCollapsible, SidebarCollapsibleTrigger, SidebarCollapsibleContent,
  SidebarSlidingViews, SidebarSlidingView, useSidebar,
} from '../src/lib/custom/index.js';
describe('sidebar exports', () => {
  it('exposes every part as a named export', () => {
    const parts = [SidebarProvider, SidebarRoot, SidebarHeader, SidebarContent, SidebarFooter,
      SidebarLoading, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem,
      SidebarMenuButton, SidebarMenuBadge, SidebarMenuSub, SidebarMenuSubItem,
      SidebarMenuSubButton, SidebarSeparator, SidebarTrigger, SidebarClose,
      SidebarRail, SidebarResizeHandle, SidebarPanelIcon, SidebarMenuChevron,
      SidebarCollapsible, SidebarCollapsibleTrigger, SidebarCollapsibleContent,
      SidebarSlidingViews, SidebarSlidingView];
    expect(parts.filter(Boolean).length).toBe(27);
    expect(typeof useSidebar).toBe('function');
  });
  it('compound object carries all 27 members + Root', () => {
    const keys = ['Provider','Root','Header','Content','Footer','Loading','Group','GroupLabel',
      'Menu','MenuItem','MenuButton','MenuBadge','MenuSub','MenuSubItem','MenuSubButton',
      'Separator','Trigger','Close','Rail','ResizeHandle','PanelIcon','MenuChevron',
      'Collapsible','CollapsibleTrigger','CollapsibleContent','SlidingViews','SlidingView'];
    const missing = keys.filter(k => !Sidebar[k]);
    expect(missing).toEqual([]);
    expect(keys.length).toBe(27);
  });
});
