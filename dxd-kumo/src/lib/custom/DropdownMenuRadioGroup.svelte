<script>
  import { DropdownMenu as BitsMenu } from 'bits-ui';

  let { children, value = $bindable(''), onValueChange = undefined, ...rest } = $props();
</script>

<BitsMenu.RadioGroup bind:value {onValueChange} {...rest}>
  {@render children?.()}
</BitsMenu.RadioGroup>
