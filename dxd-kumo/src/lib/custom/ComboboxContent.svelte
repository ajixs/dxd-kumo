<script>
  // ComboboxContent — 1:1 port dari upstream Combobox.Content
  // (combobox.tsx:202-270). Portal + Positioner + Popup digabung karena
  // bits-ui Content sudah merangkap keduanya (PopperLayer).
  // Kelas popup (live parity): flex flex-col, max-h-[min(var(--available-height),24rem)],
  // max-w-(--available-width) min-w-(--anchor-width) py-1.5 bg-kumo-base
  // text-kumo-default rounded-lg shadow-lg ring ring-kumo-line.
  import { Combobox as BitsCombobox } from 'bits-ui';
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
    ...rest
  } = $props();

  const classes = $derived(
    cn(
      'flex flex-col', // flexbox layout for sticky input + scrollable list
      'max-h-[min(var(--available-height),24rem)] max-w-(--available-width) min-w-(--anchor-width) py-1.5',
      'bg-kumo-base text-kumo-default', // background
      'rounded-lg shadow-lg ring ring-kumo-line', // border part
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
    class={classes}
    data-kumo-component="Combobox"
    data-kumo-part="popup"
    style="min-width: var(--bits-floating-anchor-width);"
  >
    {#if children}
      {@render children()}
    {/if}
  </BitsCombobox.Content>
</BitsCombobox.Portal>
