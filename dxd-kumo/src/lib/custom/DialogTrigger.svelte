<script>
  import { getContext } from 'svelte';
  import { Dialog as BitsDialog, AlertDialog as BitsAlertDialog } from 'bits-ui';
  import { mergeProps } from 'svelte-toolbelt';
  import { cn } from '../../utils/cn.js';
  import { DIALOG_ROLE_CONTEXT_KEY } from './dialog-variants.js';

  /**
   * `Dialog.Trigger` — a button that opens the dialog when clicked. Pass a
   * `render` snippet to render a custom element (e.g. a Kumo `Button`).
   */
  let {
    render = undefined,
    class: klass = '',
    children,
    ...rest
  } = $props();

  const role = $derived(getContext(DIALOG_ROLE_CONTEXT_KEY)?.role ?? 'dialog');

  function resolveProps(iProps) {
    const props = mergeProps(
      {
        'data-kumo-component': 'Dialog',
        'data-kumo-part': 'trigger',
      },
      iProps.props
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

{#if role === 'alertdialog'}
  <BitsAlertDialog.Trigger child={triggerChild} {...rest} />
{:else}
  <BitsDialog.Trigger child={triggerChild} {...rest} />
{/if}
