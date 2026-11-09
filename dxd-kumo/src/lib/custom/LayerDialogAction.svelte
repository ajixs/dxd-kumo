<script>
  // `LayerDialog.Action` — the primary action of the dialog. Renders a Kumo
  // Button, optionally wrapped in a split-button group whose menu trigger
  // exposes related actions (upstream `LayerDialogAction`).
  import { getContext } from 'svelte';
  import Button from './Button.svelte';
  import ButtonGroup from './ButtonGroup.svelte';
  import DropdownMenu from './dropdown-compound.js';
  import Icon from './Icon.svelte';
  import { cn } from '../../utils/cn.js';
  import { LAYER_DIALOG_PORTAL_KEY } from './layer-dialog-variants.js';

  let {
    loading = false,
    menu = undefined,
    menuLabel = 'More actions',
    variant = 'primary',
    class: className = '',
    children,
    ...rest
  } = $props();

  const container = getContext(LAYER_DIALOG_PORTAL_KEY);
</script>

{#snippet caretIcon()}
  <Icon name="caret-down" />
{/snippet}

{#snippet triggerRender({ props })}
  <Button {...props} aria-label={menuLabel} {variant} shape="square" icon={caretIcon} />
{/snippet}

{#if menu?.length}
  <ButtonGroup aria-label={menuLabel}>
    <Button {loading} {variant} class={className} {...rest}>
      {@render children?.()}
    </Button>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger render={triggerRender} />
      <DropdownMenu.Content container={container?.container}>
        {#each menu as item, index (index)}
          <DropdownMenu.Item>{@render item?.()}</DropdownMenu.Item>
        {/each}
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </ButtonGroup>
{:else}
  <Button {loading} {variant} class={className} {...rest}>
    {@render children?.()}
  </Button>
{/if}
