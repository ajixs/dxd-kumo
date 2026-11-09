<script>
  // Breadcrumbs root — 1:1 port of the upstream `Breadcrumb` component
  // (packages/kumo/src/components/breadcrumbs/breadcrumbs.tsx).
  //
  // Upstream inspects the React child element types to build a condensed
  // mobile trail (`... > Parent > Current`). Svelte snippets are opaque, so
  // the port renders the children into two containers and collapses the
  // mobile one in the DOM after render: every crumb except the last two and
  // every separator is hidden, and an ellipsis + two separators are injected
  // around the kept crumbs. The desktop container is untouched.
  import { cn } from '../../utils/cn.js';
  import {
    breadcrumbsVariants,
    KUMO_BREADCRUMBS_DEFAULT_VARIANTS,
  } from './breadcrumbs-variants.js';

  let {
    size = KUMO_BREADCRUMBS_DEFAULT_VARIANTS.size,
    class: className = '',
    children,
    ...rest
  } = $props();

  let mobileEl = $state(null);
  let observer = null;
  // Suppresses observer callbacks triggered by the collapse pass itself.
  let suspended = false;

  const COLLAPSED_ATTR = 'data-kumo-breadcrumbs-collapsed';
  const INJECTED_ATTR = 'data-kumo-breadcrumbs-injected';

  function makeSeparator() {
    const span = document.createElement('span');
    span.className = 'flex shrink-0 items-center text-kumo-inactive';
    span.setAttribute('aria-hidden', 'true');
    span.setAttribute('data-kumo-part', 'separator');
    span.innerHTML =
      '<svg width="24" height="24" fill="none" viewBox="0 0 24 24">' +
      '<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" ' +
      'stroke-width="1.5" d="M10.75 8.75L14.25 12L10.75 15.25"/></svg>';
    span.setAttribute(INJECTED_ATTR, '');
    return span;
  }

  // Collapse the mobile trail to `... > Parent > Current` when there are
  // more than two crumbs, mirroring `getMobileBreadcrumbChildren`.
  function collapseMobileTrail() {
    if (!mobileEl || suspended) return;
    suspended = true;
    try {
      collapseMobileTrailInternal();
    } finally {
      setTimeout(() => {
        suspended = false;
      }, 0);
    }
  }

  function collapseMobileTrailInternal() {
    if (!mobileEl) return;

    // Restore anything collapsed or injected on a previous pass.
    mobileEl.querySelectorAll(`[${COLLAPSED_ATTR}]`).forEach((node) => {
      node.style.display = '';
      node.removeAttribute(COLLAPSED_ATTR);
    });
    mobileEl.querySelectorAll(`[${INJECTED_ATTR}]`).forEach((node) => node.remove());

    const links = [...mobileEl.querySelectorAll('a[data-kumo-part="link"]')];
    const current = mobileEl.querySelector('[data-kumo-part="current"]');
    // Crumb elements in document order: links first, current last (Svelte
    // renders children in order and Current never precedes a Link here).
    const crumbs = current ? [...links, current] : links;

    if (crumbs.length <= 2) return;

    const kept = crumbs.slice(-2);

    // Hide all other crumbs and every original separator.
    for (const crumb of crumbs) {
      if (kept.includes(crumb)) continue;
      crumb.style.display = 'none';
      crumb.setAttribute(COLLAPSED_ATTR, '');
    }
    for (const separator of mobileEl.querySelectorAll('[data-kumo-part="separator"]')) {
      separator.style.display = 'none';
      separator.setAttribute(COLLAPSED_ATTR, '');
    }

    // Inject: [Ellipsis, Separator] before the kept parent crumb and one
    // separator between the two kept crumbs, matching upstream's
    // `trailingItems` shape.
    const parent = kept[0];
    const ellipsis = document.createElement('span');
    ellipsis.className = 'flex shrink-0 items-center text-kumo-subtle';
    ellipsis.setAttribute('aria-hidden', 'true');
    ellipsis.textContent = '...';
    ellipsis.setAttribute(INJECTED_ATTR, '');
    parent.before(ellipsis, makeSeparator());
    if (kept[1]) {
      kept[1].before(makeSeparator());
    }
  }

  $effect(() => {
    // Re-run whenever the mobile container node swaps.
    void mobileEl;
    if (!mobileEl) return;
    collapseMobileTrail();
    observer = new MutationObserver(collapseMobileTrail);
    observer.observe(mobileEl, { childList: true });
    return () => {
      observer?.disconnect();
      observer = null;
    };
  });
</script>

<nav
  aria-label="breadcrumb"
  class={cn(breadcrumbsVariants({ size }), className)}
  {...rest}
>
  <div class="contents sm:hidden" bind:this={mobileEl}>
    {@render children?.()}
  </div>
  <div class="hidden sm:contents">
    {@render children?.()}
  </div>
</nav>
