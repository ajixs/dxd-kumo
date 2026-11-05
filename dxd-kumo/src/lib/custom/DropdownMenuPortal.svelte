<script>
  import { DropdownMenu as BitsMenu } from 'bits-ui';

  let { children, to = undefined, disabled = false } = $props();
</script>

<!-- DropdownMenu.Portal — the compound part exists for parity with upstream
     React `DropdownMenu.Portal`. Bits UI exposes the primitive Portal itself,
     so this part wraps it and accepts the same `to`/`disabled` options. -->

<BitsMenu.Portal to={to} disabled={disabled}>
  {@render children?.()}
</BitsMenu.Portal>
