<script>
  import { cn } from '../../utils/cn.js';
  import Checkbox from './Checkbox.svelte';
  import TableCell from './TableCell.svelte';

  /**
   * Special cell that makes the entire cell area a hit target for the
   * checkbox — 1:1 port of upstream `TableCheckCell`.
   *
   * `onCheckedChange` receives the new checked state as its first argument and
   * a change-details object as its optional second argument.
   */
  let {
    checked = false,
    indeterminate = false,
    onCheckedChange = undefined,
    /** @deprecated Use `onCheckedChange` instead. Will be removed in a future major version. */
    onValueChange = undefined,
    label = undefined,
    disabled = false,
    class: klass = undefined,
    children,
    ...rest
  } = $props();

  const className = $derived(cn('w-10 leading-none', klass));

  // Upstream forwards Base UI's CheckboxChangeEventDetails (a `{ event, ... }`
  // object) as the second callback argument, so consumers can call
  // `eventDetails.event.stopPropagation()` to keep the click away from a row
  // handler. bits-ui only reports the value, so the native event is captured in
  // the cell's capture phase — it runs before the checkbox button handles the
  // click, which keeps `event` available when the callback fires.
  let lastEvent = undefined;

  function recordEvent(event) {
    lastEvent = event;
  }

  function handleCheckedChange(newChecked) {
    onCheckedChange?.(newChecked, { checked: newChecked, event: lastEvent });
    onValueChange?.(newChecked);
  }
</script>

<TableCell
  class={className}
  onclickcapture={recordEvent}
  onkeydowncapture={recordEvent}
  {...rest}
>
  <Checkbox
    {checked}
    {indeterminate}
    onCheckedChange={handleCheckedChange}
    aria-label={label ?? 'Select row'}
    {disabled}
    class="relative before:absolute before:-inset-3 before:content-['']"
  />
  {@render children?.()}
</TableCell>
