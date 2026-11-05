<script>
  import { cn } from '../../utils/cn.js';
  import { mergeProps } from 'svelte-toolbelt';
  import { getContext } from 'svelte';
  import {
    linkVariants,
    KUMO_LINK_DEFAULT_VARIANTS,
  } from './link-variants.js';

  /**
   * Link component for consistent inline text links.
   *
   * Link is a presentational component — it handles visual styling and
   * accessibility. Routing behavior belongs in the application layer, via
   * either the `render` snippet prop or a `LinkProvider`.
   *
   * - Without `render`: renders via LinkProvider (default `<a>` or configured component)
   * - With `render`: invokes the snippet with merged props (bypasses LinkProvider)
   *
   * @example Internal link
   * ```svelte
   * <Link href="/docs">Learn more</Link>
   * ```
   *
   * @example External link with icon
   * ```svelte
   * <Link href="https://cloudflare.com" target="_blank" rel="noopener noreferrer">
   *   Visit Cloudflare <Link.ExternalIcon />
   * </Link>
   * ```
   */
  let {
    children,
    class: className = '',
    variant = KUMO_LINK_DEFAULT_VARIANTS.variant,
    href = undefined,
    render = undefined,
    to = undefined,
    ...rest
  } = $props();

  const LINK_CONTEXT_KEY = 'kumo-link-component';

  // The default anchor resolves `href ?? to`, so the deprecated `to` prop
  // still works (backwards compat) while emitting a dev-only warning.
  const resolvedHref = $derived(href ?? to ?? undefined);
  const linkProvider = getContext(LINK_CONTEXT_KEY);
  const LinkComponent = $derived(linkProvider ? linkProvider() : undefined);

  const defaultProps = $derived({
    'data-kumo-component': 'Link',
    class: cn(
      linkVariants({ variant }),
      'group/link inline-flex items-center gap-[0.1875em] has-[>[data-kumo-component=Badge]]:rounded-full',
    ),
  });

  // `render` bypasses LinkProvider entirely.
  const useRender = $derived(render !== undefined);

  // `href ?? to` maps onto the merged props so the LinkProvider component
  // (and the default `<a>`) always sees the web-standard `href`.
  const mergedProps = $derived(
    mergeProps(defaultProps, rest, {
      href: resolvedHref,
      class: cn(defaultProps.class, className),
    }),
  );

  $effect.pre(() => {
    if (to !== undefined) {
      console.warn(
        '[kumo] Link: The `to` prop is deprecated. Use `href` instead.\n\n' +
          'If your app uses a client-side router, configure a LinkProvider that\n' +
          'maps `href` to your router\'s navigation prop. See:\n' +
          'https://kumo.cfops.it/utilities/link-provider\n\n' +
          'Migration example:\n' +
          '  Before: <Link to="/page">…</Link>\n' +
          '  After:  <Link href="/page">…</Link>',
      );
    }
  });
</script>

{#if useRender}
  {@render render(mergedProps)}
{:else if LinkComponent}
  {@const Comp = LinkComponent}
  <Comp {...mergedProps}>
    {@render children?.()}
  </Comp>
{:else}
  <a {...mergedProps}>{@render children?.()}</a>
{/if}
