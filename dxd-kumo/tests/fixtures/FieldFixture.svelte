<script>
  import Field from '../../src/lib/custom/Field.svelte';
  import Input from '../../src/lib/custom/Input.svelte';
  import FieldContextProbe from './FieldContextProbe.svelte';

  let {
    label = undefined,
    description = undefined,
    error = undefined,
    fieldId = undefined,
    controlFirst = false,
    hideLabel = false,
    required = undefined,
    inputRequired = false,
    pattern = undefined,
    value = undefined,
  } = $props();
</script>

<Field {label} {description} {error} {fieldId} {controlFirst} {hideLabel} {required}>
  <Input aria-label="Control" required={inputRequired} {pattern} {value} />
  <FieldContextProbe />
</Field>
