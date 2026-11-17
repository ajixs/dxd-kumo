<script>
  // Host for the Field audit: label shapes, description/error interplay,
  // controlFirst, hideLabel and validity-key matching.
  import { Field, Input } from '../../src/lib/custom/index.js';

  let {
    mode = 'basic',
    label = 'Email',
    description = undefined,
    error = undefined,
    controlFirst = false,
    hideLabel = false,
    required = undefined,
    labelTooltip = undefined,
  } = $props();
</script>

{#if mode === 'basic'}
  <Field {label} {description} {error} {required} {labelTooltip}>
    <Input placeholder="you@example.com" />
  </Field>
{:else if mode === 'controlFirst'}
  <Field {label} {controlFirst}>
    <input type="checkbox" id="cb" />
  </Field>
{:else if mode === 'hideLabel'}
  <Field {label} {hideLabel}>
    <Input aria-label="Own name" placeholder="you@example.com" />
  </Field>
{:else if mode === 'noLabel'}
  <Field {description}>
    <Input aria-label="Recovery phone" placeholder="+1 555-0000" />
  </Field>
{:else if mode === 'match'}
  <Field {label} {description} {error}>
    <Input required minlength={8} placeholder="at least 8" />
  </Field>
{/if}
