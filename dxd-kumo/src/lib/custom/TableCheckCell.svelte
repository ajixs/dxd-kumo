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

  function handleCheckedChange(newChecked) {
    // Upstream forwards Base UI's CheckboxChangeEventDetails as the second
    // argument; bits-ui only reports the value, so we provide a minimal
    // details object to keep the same callback signature.
    const eventDetails = { checked: newChecked };
    onCheckedChange?.(newChecked, eventDetails);
    onValueChange?.(newChecked);
  }
</script>

<TableCell class={className} {...rest}>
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
