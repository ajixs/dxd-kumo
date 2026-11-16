import { getContext, setContext } from 'svelte';

/**
 * Collapsible context for sidebar sections. Upstream `SidebarCollapseContext`.
 * Defaults mirror upstream so `MenuChevron` works outside a Collapsible.
 */
const COLLAPSE_KEY = 'kumo-sidebar-collapse';

const DEFAULT = {
  contentId: '',
  isOpen: true,
  isCollapsible: false,
  autoScrollOnOpen: false,
  toggle: () => {},
  completeOpenChange: () => {},
};

export function setSidebarCollapse(context) {
  setContext(COLLAPSE_KEY, context);
}

export function getSidebarCollapse() {
  return getContext(COLLAPSE_KEY) ?? DEFAULT;
}

/** Upstream `isCollapsibleContentShown`. */
export function isCollapsibleContentShown(isOpen, sidebar) {
  return Boolean(
    isOpen && (sidebar.isMobile ? sidebar.openMobile : sidebar.state !== 'collapsed')
  );
}
