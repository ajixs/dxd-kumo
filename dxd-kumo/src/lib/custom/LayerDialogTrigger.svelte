<script>
  // `LayerDialog.Trigger` — a button that opens the dialog when clicked.
  // Pass a `render` snippet to render a custom element (e.g. a Kumo Button).
  import { getContext } from 'svelte';
  import { Dialog as BitsDialog, AlertDialog as BitsAlertDialog } from 'bits-ui';
  import { mergeProps } from 'svelte-toolbelt';
  import { cn } from '../../utils/cn.js';
  import { LAYER_DIALOG_CONTEXT_KEY } from './layer-dialog-variants.js';

  let {
    render = undefined,
    class: klass = '',
    children,
    ...rest
  } = $props();

  const isAlert = $derived(
    getContext(LAYER_DIALOG_CONTEXT_KEY)?.alert ?? false,
  );

  function resolveProps(iProps) {
    const props = mergeProps(
      {
        'data-kumo-component': 'LayerDialog',
        'data-kumo-part': 'trigger',
      },
      iProps.props,
    );
    props.class = cn(klass, iProps.props?.class);
    return props;
  }
</script>

{#snippet triggerChild(iProps)}
  {#if render}
    {@render render({ props: resolveProps(iProps) })}
  {:else}
    <button type="button" {...resolveProps(iProps)}>{@render children?.()}</button>
  {/if}
{/snippet}

{#if isAlert}
  <BitsAlertDialog.Trigger child={triggerChild} {...rest} />
{:else}
  <BitsDialog.Trigger child={triggerChild} {...rest} />
{/if}
