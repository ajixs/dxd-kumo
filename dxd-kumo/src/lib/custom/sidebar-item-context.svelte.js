import { getContext, setContext } from 'svelte';

/**
 * Upstream uses two boolean React contexts so `MenuButton` / `MenuSubButton`
 * know whether they are already wrapped in an explicit `<li>`. When they are
 * not, they auto-wrap themselves.
 *
 * Contexts are set per-instance by `SidebarMenuItem` / `SidebarMenuSubItem`.
 */
const MENU_ITEM_KEY = 'kumo-sidebar-menu-item';
const MENU_SUB_ITEM_KEY = 'kumo-sidebar-menu-sub-item';

export function setInsideMenuItem(value) {
  setContext(MENU_ITEM_KEY, value);
}

export function isInsideMenuItem() {
  return getContext(MENU_ITEM_KEY) === true;
}

export function setInsideMenuSubItem(value) {
  setContext(MENU_SUB_ITEM_KEY, value);
}

export function isInsideMenuSubItem() {
  return getContext(MENU_SUB_ITEM_KEY) === true;
}
