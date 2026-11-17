<script>
  // Host for the TagInput audit: Field wrapper, description/error wiring,
  // maxValues, form name and readOnly.
  import { TagInput } from '../../src/lib/custom/index.js';

  let {
    label = undefined,
    description = undefined,
    error = undefined,
    defaultValue = ['frontend', 'priority'],
    maxValues = undefined,
    name = undefined,
    readOnly = false,
    disabled = false,
    labels = undefined,
  } = $props();
</script>

<TagInput
  {label}
  {description}
  {error}
  {defaultValue}
  {maxValues}
  {name}
  {readOnly}
  {disabled}
  {labels}
  placeholder="Add a label"
/>
