<script>
  import { cn } from '../../utils/cn.js';
  import {
    KUMO_TABLE_OF_CONTENTS_ITEM_BASE,
    KUMO_TABLE_OF_CONTENTS_VARIANTS,
  } from './table-of-contents-variants.js';

  /**
   * TableOfContents.Item — 1:1 port of upstream `TableOfContentsItem`.
   * Wrapped in `<li class="-ml-0.5">`; renders an anchor by default, or the
   * caller's own element through the `render` snippet (the Svelte equivalent
   * of the upstream `render` ReactElement prop — the snippet receives the
   * merged anchor props plus the `children` snippet).
   */
  let {
    active = false,
    className = undefined,
    class: klass = undefined,
    children,
    href = undefined,
    render = undefined,
    onclick = undefined,
    ...rest
  } = $props();

  const stateClasses = $derived(
    active
      ? KUMO_TABLE_OF_CONTENTS_VARIANTS.state.active.classes
      : KUMO_TABLE_OF_CONTENTS_VARIANTS.state.default.classes,
  );

  const itemProps = $derived({
    href,
    class: cn(KUMO_TABLE_OF_CONTENTS_ITEM_BASE, stateClasses, className, klass),
    "aria-current": active ? "true" : undefined,
    "data-kumo-component": "TableOfContents",
    "data-kumo-part": "item",
    onclick,
    ...rest,
  });
</script>

<li class="-ml-0.5">
  {#if render}
    {@render render({ props: itemProps, children })}
  {:else}
    <a {...itemProps}>
      <span class="block min-w-0 leading-5">
        {#if children}
          {@render children()}
        {/if}
      </span>
    </a>
  {/if}
</li>
