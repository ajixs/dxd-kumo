<script>
  import { onMount } from 'svelte';
  import {
    TEXT_COLOR_TOKENS,
    CORE_COLOR_TOKENS,
    COMPONENT_COLOR_GROUPS,
    PRIMITIVE_COLOR_TOKENS,
  } from './color-tokens.js';

  /**
   * Token Reference — the live list of every color token.
   *
   * Upstream generates this from the `virtual:kumo-colors` build plugin and
   * shows swatch + name + resolved value for every token. This port derives the
   * names at build time (scripts/generate-color-tokens.mjs) and resolves the
   * values at runtime with `getComputedStyle`, so the reference follows
   * light/dark mode and theme overrides instead of freezing one mode.
   *
   * Re-reads on theme change: the docs shell flips `data-mode` on <html>, and a
   * MutationObserver picks that up so swatches never go stale.
   */
  const varName = (token) => `--${token}`;

  let values = $state({});
  let ready = $state(false);

  function readAll() {
    if (typeof window === 'undefined') return;
    const cs = getComputedStyle(document.documentElement);
    const next = {};
    for (const t of TEXT_COLOR_TOKENS) next[`text-kumo-${t}`] = cs.getPropertyValue(varName(`text-color-kumo-${t}`)).trim();
    for (const t of CORE_COLOR_TOKENS) next[`bg-kumo-${t}`] = cs.getPropertyValue(varName(`color-kumo-${t}`)).trim();
    for (const list of Object.values(COMPONENT_COLOR_GROUPS)) {
      for (const t of list) next[`bg-kumo-${t}`] = cs.getPropertyValue(varName(`color-kumo-${t}`)).trim();
    }
    for (const t of PRIMITIVE_COLOR_TOKENS) {
      next[`bg-kumo-${t}`] = cs.getPropertyValue(varName(`color-kumo-${t}`)).trim();
    }
    values = next;
    ready = true;
  }

  onMount(() => {
    readAll();
    const observer = new MutationObserver(readAll);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-mode', 'data-theme', 'class'],
    });
    return () => observer.disconnect();
  });

  // A token whose custom property resolves to nothing is not usable as a class
  // (Tailwind v4 only emits variables that a generated utility references), so
  // it is filtered out rather than printed as "not defined".
  const has = (token) => Boolean(values[token]);

  const textRows = $derived(TEXT_COLOR_TOKENS.map((t) => `text-kumo-${t}`).filter((t) => !ready || has(t)));
  const coreRows = $derived(CORE_COLOR_TOKENS.map((t) => `bg-kumo-${t}`).filter((t) => !ready || has(t)));
  const groupRows = $derived(
    Object.entries(COMPONENT_COLOR_GROUPS).map(([key, list]) => ({
      key,
      label: key.charAt(0).toUpperCase() + key.slice(1),
      tokens: list.map((t) => `bg-kumo-${t}`).filter((t) => !ready || has(t)),
    })).filter((g) => g.tokens.length > 0)
  );

  const primitiveRows = $derived(
    PRIMITIVE_COLOR_TOKENS.map((t) => `bg-kumo-${t}`).filter((t) => !ready || has(t))
  );

  const count = $derived(
    textRows.length +
      coreRows.length +
      primitiveRows.length +
      groupRows.reduce((n, g) => n + g.tokens.length, 0)
  );
</script>

{#snippet swatch(token)}
  <div class="flex min-w-0 items-start gap-2">
    <span
      class="inline-flex h-8 w-8 shrink-0 rounded border border-kumo-fill"
      style="background: {values[token] ?? 'transparent'};"
      aria-hidden="true"
    ></span>
    <div class="flex min-w-0 flex-col text-xs text-kumo-default">
      <span class="text-[10px] tracking-wide uppercase opacity-70">{token.split('-')[0]}</span>
      <code class="truncate text-[11px]" title={values[token] ?? ''}>{token}</code>
      <span class="truncate font-mono text-[10px] text-kumo-subtle" title={values[token] ?? ''}>
        {values[token] || (ready ? 'not defined' : '…')}
      </span>
    </div>
  </div>
{/snippet}

{#snippet grid(tokens)}
  <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
    {#each tokens as token (token)}
      {@render swatch(token)}
    {/each}
  </div>
{/snippet}

<div class="my-6 flex flex-col gap-6 text-kumo-default">
  <div class="flex flex-col gap-1">
    <p class="m-0 text-sm text-kumo-default">
      Displaying {count} tokens. Values are read from the live stylesheet, so they
      change with light/dark mode and theme overrides.
    </p>
  </div>

  <section class="flex flex-col gap-3">
    <h4 class="m-0 text-sm font-semibold">Text Colors ({textRows.length})</h4>
    {@render grid(textRows)}
  </section>

  <section class="flex flex-col gap-3">
    <h4 class="m-0 text-sm font-semibold">
      Surface, State &amp; Theme Colors ({coreRows.length})
    </h4>
    {@render grid(coreRows)}
  </section>

  {#if primitiveRows.length > 0}
    <section class="flex flex-col gap-3">
      <h4 class="m-0 text-xs font-semibold text-kumo-subtle">
        Primitive Palette ({primitiveRows.length})
      </h4>
      <p class="m-0 text-xs text-kumo-subtle">
        Raw palette steps behind the semantic tokens. Use the semantic tokens above
        in application code — these exist so the scale is visible.
      </p>
      {@render grid(primitiveRows)}
    </section>
  {/if}

  {#each groupRows as group (group.key)}
    <section class="flex flex-col gap-3">
      <h4 class="m-0 text-xs font-semibold text-kumo-subtle">
        {group.label} Colors ({group.tokens.length})
      </h4>
      {@render grid(group.tokens)}
    </section>
  {/each}
</div>
