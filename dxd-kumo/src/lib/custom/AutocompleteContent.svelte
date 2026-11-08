<script>
  // AutocompleteContent — port dari upstream Autocomplete.Content
  // (autocomplete.tsx:173-214). Portal + Positioner + Popup digabung karena
  // bits-ui Content sudah merangkap keduanya.
  //
  // Positioning: PLAIN bits-ui (pola Select). Tidak perlu workaround place()
  // ala ComboboxContent — BitsCombobox.Input sudah mendaftarkan diri sebagai
  // anchor ke FloatingLayer (FloatingLayer.Anchor), jadi popup terposisi benar.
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
  // Parity upstream: state.empty && "hidden" — popup disembunyikan saat
  // tidak ada item yang lolos filter. Pengecualian: bila consumer
  // merender Autocomplete.Empty, popup tetap tampil untuk pesan not-found.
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
      hidePopup && 'hidden',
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
    style="min-width: var(--bits-floating-anchor-width);"
    {...rest}
  >
    {#if children}
      {@render children()}
    {/if}
  </BitsCombobox.Content>
</BitsCombobox.Portal>
