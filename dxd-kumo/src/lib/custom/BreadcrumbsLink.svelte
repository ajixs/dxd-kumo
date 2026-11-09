<script>
  // Breadcrumbs.Link — 1:1 port of the upstream `Link` member
  // (packages/kumo/src/components/breadcrumbs/breadcrumbs.tsx).
  import { getContext } from 'svelte';

  let { href, icon = undefined, children } = $props();

  const LINK_CONTEXT_KEY = 'kumo-link-component';
  const linkProvider = getContext(LINK_CONTEXT_KEY);
  const LinkComponent = $derived(linkProvider ? linkProvider() : undefined);
</script>

{#if LinkComponent}
  <!-- Upstream passes `to={href}` to the configured link component. -->
  {@const Comp = LinkComponent}
  <Comp
    data-kumo-component="Breadcrumbs"
    data-kumo-part="link"
    to={href}
    class="flex shrink-0 items-center gap-1 whitespace-nowrap text-kumo-subtle no-underline"
  >
    {#if typeof icon === 'string'}
      <!-- eslint-disable-next-line svelte/no-at-html-tags -->
      <span class="flex shrink-0 items-center">{@html icon}</span>
    {:else if icon}
      <span class="flex shrink-0 items-center">{@render icon()}</span>
    {/if}
    <span>{@render children?.()}</span>
  </Comp>
{:else}
  <a
    data-kumo-component="Breadcrumbs"
    data-kumo-part="link"
    href={href}
    class="flex shrink-0 items-center gap-1 whitespace-nowrap text-kumo-subtle no-underline"
  >
    {#if typeof icon === 'string'}
      <!-- eslint-disable-next-line svelte/no-at-html-tags -->
      <span class="flex shrink-0 items-center">{@html icon}</span>
    {:else if icon}
      <span class="flex shrink-0 items-center">{@render icon()}</span>
    {/if}
    <span>{@render children?.()}</span>
  </a>
{/if}
