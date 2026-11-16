<script>
  import { onMount } from 'svelte';
  import {
    TEXT_COLOR_TOKENS,
    CORE_COLOR_TOKENS,
    COMPONENT_COLOR_GROUPS,
    PRIMITIVE_COLOR_TOKENS,
  } from './color-tokens.js';

  /**
   * Token Reference — 1:1 port of upstream `ColorsDemo.tsx` (TailwindColorTokens
   * + TokenGrid + ColorSwatch).
   *
   * Upstream gets `token.light` / `token.dark` from the `virtual:kumo-colors`
   * build plugin. This port reads the same pair at runtime by flipping
   * `data-mode` on <html>, resolving, then restoring — so each card shows both
   * modes exactly like upstream instead of only the active one.
   *
   * Upstream also shows the value converted to hex; that is reproduced with the
   * canvas trick from `colorToHex`.
   */

  /** Component names upstream recognizes (registry-driven there). */
  const COMPONENT_NAMES = new Set(['badge', 'banner']);

  /**
   * Upstream `getComponentFromToken`: only `--color-kumo-<component>-<variant>`
   * with a known component becomes a component group; everything else is
   * semantic. `arrow-*`, `shadow-*` and the raw palette therefore land in the
   * semantic bucket, matching upstream.
   */
  function componentOf(token) {
    // Upstream works on the bare name (`kumo-badge-red`), so the utility prefix
    // must be stripped first — otherwise segments[0] is always `bg`/`text` and
    // no component group is ever detected.
    const bare = token.replace(/^(text|bg)-/, '');
    const segments = bare.split('-');
    if (segments.length < 3) return null; // kumo + component + variant
    if (segments[0] !== 'kumo') return null;
    return COMPONENT_NAMES.has(segments[1]) ? segments[1] : null;
  }

  /** `text-kumo-default` → `--text-color-kumo-default`; `bg-kumo-base` → `--color-kumo-base`. */
  function cssVarName(token) {
    const bare = token.replace(/^(text|bg)-/, '');
    return token.startsWith('text-') ? `--text-color-${bare}` : `--color-${bare}`;
  }

  /** Upstream `colorToHex`: resolve any CSS color to #rrggbb via canvas. */
  function colorToHex(color) {
    if (typeof document === 'undefined') return null;
    if (!color || color === 'transparent') return null;
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      if (a === 0) return null;
      return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    } catch {
      return null;
    }
  }

  const ALL_TOKENS = $derived.by(() => {
    const list = [
      ...TEXT_COLOR_TOKENS.map((t) => `text-kumo-${t}`),
      ...CORE_COLOR_TOKENS.map((t) => `bg-kumo-${t}`),
      ...Object.values(COMPONENT_COLOR_GROUPS).flat().map((t) => `bg-kumo-${t}`),
      ...PRIMITIVE_COLOR_TOKENS.map((t) => `bg-kumo-${t}`),
    ];
    return [...new Set(list)];
  });

  let data = $state({});
  let ready = $state(false);

  // Sampling both modes means WRITING `data-mode` on <html>. The observer below
  // watches that same attribute, so naively re-reading on every mutation loops
  // forever (each sample fires the observer, which samples again). Disconnecting
  // the observer while sampling is the only reliable fix: the guard flag alone
  // is not enough, because MutationObserver callbacks run AFTER the flag is
  // cleared.
  let observer = null;

  function readBothModes() {
    if (typeof window === 'undefined') return;
    observer?.disconnect();
    const root = document.documentElement;
    const previous = root.dataset.mode ?? 'light';
    const next = {};

    try {
      for (const mode of ['light', 'dark']) {
        root.dataset.mode = mode;
        const cs = getComputedStyle(root);
        for (const token of ALL_TOKENS) {
          const raw = cs.getPropertyValue(cssVarName(token)).trim();
          (next[token] ??= {})[mode] = raw;
        }
      }
    } finally {
      // Always restore, even if a lookup throws.
      root.dataset.mode = previous;
    }

    data = next;
    ready = true;

    // Re-arm on the next task so the writes above cannot re-enter.
    queueMicrotask(() => {
      observer?.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-mode', 'data-theme'],
      });
    });
  }

  onMount(() => {
    readBothModes();
    observer = new MutationObserver(() => readBothModes());
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-mode', 'data-theme'],
    });
    return () => observer?.disconnect();
  });

  /** Upstream `getColorsForTheme` + partitioning. */
  const buckets = $derived.by(() => {
    const textColors = [];
    const colors = [];
    const groups = new Map();

    for (const token of ALL_TOKENS) {
      if (!ready || data[token]?.light) {
        const comp = componentOf(token);
        if (comp) {
          if (!groups.has(comp)) groups.set(comp, []);
          groups.get(comp).push(token);
        } else if (token.startsWith('text-')) {
          textColors.push(token);
        } else {
          colors.push(token);
        }
      }
    }

    const componentGroups = [...groups.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([component, tokens]) => ({
        component,
        displayName: component.charAt(0).toUpperCase() + component.slice(1),
        tokens,
      }));

    return { textColors, colors, componentGroups };
  });

  const totalShown = $derived(
    buckets.textColors.length +
      buckets.colors.length +
      buckets.componentGroups.reduce((n, g) => n + g.tokens.length, 0)
  );
</script>

{#snippet colorSwatch(label, value)}
  <div class="flex min-w-0 items-start gap-2">
    <span
      class="inline-flex h-8 w-8 shrink-0 rounded border border-kumo-fill"
      style="background: {value || 'transparent'};"
    ></span>
    <div class="flex min-w-0 flex-col text-xs text-kumo-default">
      <span class="text-[10px] tracking-wide uppercase opacity-70">{label}</span>
      <span class="text-[10px] leading-tight break-normal opacity-60">
        {value || '—'}{#if colorToHex(value)}<span
            class="ml-1 font-mono font-medium text-kumo-default">{colorToHex(value)}</span
          >{/if}
      </span>
    </div>
  </div>
{/snippet}

{#snippet tokenGrid(tokens)}
  <div class="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-2">
    {#each tokens as token (token)}
      <div
        class="flex min-w-0 items-center gap-3 rounded-md border border-kumo-fill bg-kumo-base px-3 py-2 text-xs"
      >
        <div class="flex min-w-0 flex-1 flex-col gap-1">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono text-xs font-medium break-normal">{token}</span>
          </div>
          {@render colorSwatch('Light', data[token]?.light ?? '')}
          {@render colorSwatch('Dark', data[token]?.dark ?? '')}
        </div>
      </div>
    {/each}
  </div>
{/snippet}

<div class="flex flex-col gap-6 text-kumo-default">
  <div class="flex flex-col gap-1">
    <h2 class="m-0 text-2xl font-semibold">Colors</h2>
    <div class="text-sm text-kumo-default">Displaying {totalShown} tokens</div>
  </div>

  <section class="flex flex-col gap-3">
    <h2 class="text-sm font-semibold">Text Colors ({buckets.textColors.length})</h2>
    {@render tokenGrid(buckets.textColors)}
  </section>

  <section class="flex flex-col gap-3">
    <h2 class="text-sm font-semibold">
      Surface, State &amp; Theme Colors ({buckets.colors.length})
    </h2>
    {@render tokenGrid(buckets.colors)}
  </section>

  {#if buckets.componentGroups.length > 0}
    <section class="flex flex-col gap-3">
      <h2 class="text-sm font-semibold">
        Component Colors ({buckets.componentGroups.reduce((n, g) => n + g.tokens.length, 0)})
      </h2>
      {#each buckets.componentGroups as group (group.component)}
        <div class="flex flex-col gap-3">
          <h3 class="!m-0 text-xs font-semibold text-kumo-subtle">
            {group.displayName} ({group.tokens.length})
          </h3>
          {@render tokenGrid(group.tokens)}
        </div>
      {/each}
    </section>
  {/if}
</div>
