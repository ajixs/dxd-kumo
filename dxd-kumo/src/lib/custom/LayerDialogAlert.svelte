<script>
  // `LayerDialog.Alert` — a confirmation dialog that requires the user to
  // choose an explicit action (upstream `LayerDialogAlert`).
  import LayerDialogRoot from './LayerDialogRoot.svelte';

  let {
    open = $bindable(false),
    onOpenChange = undefined,
    onOpenChangeComplete = undefined,
    dismissDisabled = false,
    children,
    ...rest
  } = $props();
</script>

<LayerDialogRoot
  alert={true}
  bind:open
  {onOpenChange}
  {onOpenChangeComplete}
  {dismissDisabled}
  {...rest}
>
  {@render children?.()}
</LayerDialogRoot>
