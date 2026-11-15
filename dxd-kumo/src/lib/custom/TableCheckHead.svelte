<script>
  import { cn } from '../../utils/cn.js';
  import Checkbox from './Checkbox.svelte';
  import TableHead from './TableHead.svelte';

  /**
   * Header counterpart of `TableCheckCell` — 1:1 port of upstream `TableCheckHead`.
   * Defaults its checkbox label to "Select all rows".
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

  // Capture the originating DOM event before bits-ui emits its value-only
  // callback, preserving Base UI's eventDetails.event consumer contract.
  let lastEvent = undefined;

  function recordEvent(event) {
    lastEvent = event;
  }

  function handleCheckedChange(newChecked) {
    onCheckedChange?.(newChecked, { checked: newChecked, event: lastEvent });
    onValueChange?.(newChecked);
  }
</script>

<TableHead
  class={className}
  onclickcapture={recordEvent}
  onkeydowncapture={recordEvent}
  {...rest}
>
  <Checkbox
    {checked}
    {indeterminate}
    onCheckedChange={handleCheckedChange}
    aria-label={label ?? 'Select all rows'}
    {disabled}
    class="relative before:absolute before:-inset-3 before:content-['']"
  />
  {@render children?.()}
</TableHead>
