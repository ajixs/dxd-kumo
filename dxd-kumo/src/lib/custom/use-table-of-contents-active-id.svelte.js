// Svelte 5 hook (runes-only, so `.svelte.js`) wrapping the upstream
// `useTableOfContentsActiveId` contract. It returns a reactive object:
//
//   const toc = useTableOfContentsActiveId({ ids, offset, root, trackHash });
//   toc.activeId      // string | null — live, tracked in markup
//   toc.selectSection // pin a section on click until scrolling settles
//
// Read `toc.activeId` directly instead of destructuring it: destructuring a
// `$state` proxy snapshots the current value at call time, which silently
// freezes the active marker in the template.
//
// SSR-safe: `activeId` starts `null` and every DOM action happens inside an
// effect, identical to the upstream React hook.
//
// Notes:
// - Call it inside a component `<script>` only — runes require an effect root.
// - jsdom (test) ships a no-op `IntersectionObserver` via `tests/setup.js`, so
//   the scrollspy effect never fires and the active state is driven by the
//   consumer through `selectSection`.
const SCROLL_SETTLE_MS = 150;

export function useTableOfContentsActiveId({
  ids = [],
  offset = 0,
  root = null,
  trackHash = true,
} = {}) {
  /** Reactive holder so markup reads stay live (`toc.activeId`). */
  const toc = $state({ activeId: null });

  /**
   * `root` may be a value or a getter. Pass a getter (`root: () => el`) when the
   * element is bound after the hook runs — a plain value is captured once at
   * call time and the observer would keep tracking the initial `null`.
   */
  const resolveRoot = () => (typeof root === "function" ? root() : root);

  /** Whether the caller's last `selectSection` call is still pinned. */
  let pinned = false;

  let settleTimer;
  let cancelPendingUnpin = null;

  const armSettleTimer = () => {
    globalThis.clearTimeout(settleTimer);
    settleTimer = globalThis.setTimeout(() => {
      cancelPendingUnpin?.();
      pinned = false;
    }, SCROLL_SETTLE_MS);
  };

  /** Pin a section; unpin once scrolling has been quiet for SCROLL_SETTLE_MS. */
  const selectSection = (id) => {
    cancelPendingUnpin?.();
    pinned = true;
    toc.activeId = id;

    const scrollTarget = resolveRoot() ?? globalThis;
    scrollTarget.addEventListener("scroll", armSettleTimer, { passive: true });
    cancelPendingUnpin = () => {
      globalThis.clearTimeout(settleTimer);
      scrollTarget.removeEventListener("scroll", armSettleTimer);
      cancelPendingUnpin = null;
    };
    armSettleTimer();
  };

  $effect(() => {
    // `ids` is rebuilt every render in the source; key effects on its content.
    // `\0` can't appear in a document id, so the round-trip is unambiguous.
    const list = ids.join("\0").split("\0");
    const elements = list
      .map((id) => globalThis.document?.getElementById?.(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const intersecting = new Set();
    const rootEl = resolveRoot();

    const observer = new globalThis.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.add(entry.target);
          else intersecting.delete(entry.target);
        }
        // Topmost tracked section in document order. When nothing is in view,
        // keep the last active id (upstream keeps the last one too).
        const first = elements.find((el) => intersecting.has(el));
        if (first && !pinned) toc.activeId = first.id;
      },
      { root: rootEl, rootMargin: `-${offset}px 0px 0px 0px` },
    );
    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  });

  $effect(() => {
    if (!trackHash) return;
    const knownIds = new Set(ids.join("\0").split("\0"));

    const syncFromHash = () => {
      let id = globalThis.location?.hash?.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        // malformed percent escape — match the raw hash instead
      }
      if (id && knownIds.has(id)) selectSection(id);
    };

    syncFromHash();
    globalThis.addEventListener("hashchange", syncFromHash);
    return () => globalThis.removeEventListener("hashchange", syncFromHash);
  });

  // Tear down the settle listener on component destroy.
  $effect(() => () => cancelPendingUnpin?.());

  return {
    get activeId() {
      return toc.activeId;
    },
    selectSection,
  };
}
