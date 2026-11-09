<script>
  /**
   * Table footer section — 1:1 port of upstream `TableFooter` (a plain pass-through).
   */
  let { class: klass = undefined, children, ...rest } = $props();
</script>

<tfoot class={klass} {...rest}>
  {@render children?.()}
</tfoot>
