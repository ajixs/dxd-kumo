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

  function handleCheckedChange(newChecked) {
    // Upstream forwards Base UI's CheckboxChangeEventDetails as the second
    // argument; bits-ui only reports the value, so we provide a minimal
    // details object to keep the same callback signature.
    const eventDetails = { checked: newChecked };
    onCheckedChange?.(newChecked, eventDetails);
    onValueChange?.(newChecked);
  }
</script>

<TableHead class={className} {...rest}>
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
