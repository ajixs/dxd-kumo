<script>
  /**
   * Table body section — 1:1 port of upstream `TableBody` (a plain styled pass-through).
   */
  let { class: klass = undefined, children, ...rest } = $props();
</script>

<tbody class={klass} {...rest}>
  {@render children?.()}
</tbody>
