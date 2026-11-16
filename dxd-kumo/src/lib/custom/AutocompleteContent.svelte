<script>
  // AutocompleteContent — port of upstream Autocomplete.Content
  // (autocomplete.tsx:173-214). Portal + Positioner + Popup are merged because
  // bits-ui Content already covers both.
  //
  // Positioning: PLAIN bits-ui (Select pattern). No place() workaround needed
  // like ComboboxContent — BitsCombobox.Input already registers itself as
  // an anchor to the FloatingLayer (FloatingLayer.Anchor), so the popup positions correctly.
  //
  // Live parity popup: flex flex-col
  //   max-h-[min(var(--available-height),24rem)] max-w-(--available-width)
  //   min-w-(--anchor-width) py-1.5
  //   bg-kumo-control text-kumo-default rounded-lg shadow-lg ring ring-kumo-line
  //   state.empty && hidden
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';

  let {
    children,
    class: klass = '',
    className = '',
    align = 'start',
    side = 'bottom',
    sideOffset = 4,
    alignOffset = undefined,
    container = undefined,
    anchor = undefined,
    avoidCollisions = undefined,
    collisionBoundary = undefined,
    collisionPadding = undefined,
    sticky = undefined,
    hideWhenDetached = undefined,
    strategy = undefined,
    updatePositionStrategy = undefined,
    ...rest
  } = $props();

  const ctxRoot = getContext('kumo-autocomplete') ?? {};
  const resolvedAnchor = $derived(anchor ?? ctxRoot.anchorEl ?? undefined);
  // Upstream parity: state.empty && "hidden" — the popup is hidden when
  // no item passes the filter. Exception: when the consumer
  // renders Autocomplete.Empty, the popup stays visible for the not-found message.
  const isEmpty = $derived(
    Boolean(ctxRoot.filterItems && ctxRoot.filterItems(ctxRoot.rawItems ?? []).length === 0),
  );
  const hidePopup = $derived(isEmpty && !ctxRoot.hasEmpty);

  const classes = $derived(
    cn(
      'flex flex-col',
      'max-h-[min(var(--bits-floating-available-height),24rem)] max-w-(--bits-floating-available-width) py-1.5',
      'bg-kumo-control text-kumo-default',
      'rounded-lg shadow-lg ring ring-kumo-line',
      klass,
      className,
    ),
  );
</script>

<BitsCombobox.Portal to={container}>
  <BitsCombobox.Content
    {align}
    {sideOffset}
    {alignOffset}
    {side}
    {avoidCollisions}
    {collisionBoundary}
    {collisionPadding}
    {sticky}
    {hideWhenDetached}
    {strategy}
    {updatePositionStrategy}
    customAnchor={resolvedAnchor}
    class={classes}
    data-kumo-component="Autocomplete"
    data-kumo-part="popup"
    data-kumo-empty={hidePopup ? 'true' : undefined}
    style="min-width: var(--bits-floating-anchor-width);"
    {...rest}
  >
    {#if children}
      {@render children()}
    {/if}
  </BitsCombobox.Content>
</BitsCombobox.Portal>
