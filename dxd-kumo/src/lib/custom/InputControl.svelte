<script>
  import { getContext } from "svelte";

  let {
    value = $bindable(),
    oninput = undefined,
    onValueChange = undefined,
    ...rest
  } = $props();

  // aria-describedby comes from the enclosing Field context (if any), so it
  // only references ids Field actually renders (showError / hasDescription)
  // instead of the mere presence of the error/description props.
  const field = getContext("field");
  const describedBy = $derived(field?.describedBy);
</script>

<input
  aria-describedby={describedBy}
  value={value}
  oninput={(e) => {
    value = e.currentTarget.value;
    oninput?.(e);
    onValueChange?.(e.currentTarget.value);
  }}
  {...rest}
/>
