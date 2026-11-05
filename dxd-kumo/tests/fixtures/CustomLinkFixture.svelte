<script>
  // Simulates an app-level LinkProvider wrapper: it receives the merged anchor
  // props from `Link` and renders them onto a custom anchor.
  let { href = undefined, class: klass = '', children, ...rest } = $props();
</script>

<a {href} class={klass} data-custom-link {...rest}>
  {@render children?.()}
</a>
