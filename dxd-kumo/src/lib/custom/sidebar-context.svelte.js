import { getContext, setContext } from 'svelte';

/**
 * Sidebar context. Upstream uses React `createContext` + `useSidebar()`; the
 * Svelte port stores a stable object whose members are getters over the
 * provider's `$state`, so reading `sidebar.open` inside a template stays
 * reactive while the object identity never changes.
 *
 * IMPORTANT: never destructure the context object (`const { open } = …`). The
 * getters must be read as properties, or you snapshot the value at read time.
 */
export const SIDEBAR_CONTEXT_KEY = 'kumo-sidebar-context';

/**
 * Hook to access sidebar state and actions from any descendant component.
 *
 * @throws Error if used outside a `Sidebar.Provider`.
 */
export function useSidebar() {
  const context = getContext(SIDEBAR_CONTEXT_KEY);
  if (!context) {
    throw new Error('useSidebar must be used within a Sidebar.Provider');
  }
  return context;
}

/** SlidingViews context — active key + ordered registration of child values. */
export const SLIDING_VIEWS_KEY = 'kumo-sidebar-sliding-views';

export function setSlidingViewsContext(context) {
  setContext(SLIDING_VIEWS_KEY, context);
}

export function getSlidingViewsContext() {
  return getContext(SLIDING_VIEWS_KEY) ?? null;
}
