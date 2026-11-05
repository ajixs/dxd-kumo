<script>
  import { setContext } from 'svelte';

  const LINK_CONTEXT_KEY = 'kumo-link-component';

  /**
   * Provides a custom link component for all `Link` instances inside the tree.
   *
   * Use this at the app root to integrate framework-specific routing
   * (or a hash-based nav scheme) while keeping `Link` framework-agnostic.
   *
   * Without a `component`, every `Link` falls back to a plain `<a href={href}>`.
   *
   * @example App root (hash-based nav)
   * ```svelte
   * <LinkProvider>
   *   <App />
   * </LinkProvider>
   * ```
   */
  let {
    /**
     * A Svelte component to render for every `Link` in this tree.
     *
     * Your wrapper receives standard anchor props (including `href`) and is
     * responsible for bridging to your router's API. When omitted, `Link`
     * renders a plain `<a href={href}>`.
     */
    component = undefined,
    children,
  } = $props();

  // Wrap the current component in a getter so `Link` sees updates if the
  // provider is re-rendered with a different component, without capturing a
  // stale reference at init time.
  const context = $derived({ component });
  setContext(LINK_CONTEXT_KEY, () => context.component);
</script>

{@render children?.()}
