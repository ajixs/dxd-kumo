<script>
  import { cn } from '../../utils/cn.js';
  import {
    KUMO_TABLE_OF_CONTENTS_ITEM_BASE,
    KUMO_TABLE_OF_CONTENTS_NESTED_LIST_CLASSES,
    KUMO_TABLE_OF_CONTENTS_VARIANTS,
  } from './table-of-contents-variants.js';

  /**
   * TableOfContents.Group — 1:1 port of upstream `TableOfContentsGroup`.
   * With `href` the label is a clickable item-styled link; without it the
   * label is a plain non-interactive title. Children live in a nested `<ul>`
   * with an extra indent for anchors and buttons.
   *
   * Note: upstream puts `onClick` on the label link only — placing it on the
   * `<li>` would also fire for clicks bubbling up from the nested items.
   */
  let {
    label,
    href = undefined,
    active = false,
    className = undefined,
    children,
    onclick = undefined,
    ...rest
  } = $props();

  const stateClasses = $derived(
    active
      ? KUMO_TABLE_OF_CONTENTS_VARIANTS.state.active.classes
      : KUMO_TABLE_OF_CONTENTS_VARIANTS.state.default.classes,
  );
</script>

<li class={cn("-ml-0.5 flex flex-col gap-2", className)} {...rest}>
  {#if href}
    <a
      {href}
      class={cn(KUMO_TABLE_OF_CONTENTS_ITEM_BASE, stateClasses)}
      aria-current={active ? "true" : undefined}
      data-kumo-component="TableOfContents"
      data-kumo-part="group-link"
      {onclick}
    >
      <span class="block min-w-0 leading-5">{label}</span>
    </a>
  {:else}
    <p class="py-0.5 pl-4 text-sm leading-5 font-medium text-kumo-subtle">{label}</p>
  {/if}
  <ul class={KUMO_TABLE_OF_CONTENTS_NESTED_LIST_CLASSES}>
    {#if children}
      {@render children()}
    {/if}
  </ul>
</li>
