<script>
  // Minimal host so tests can drive Collapsible without pulling in the whole
  // docs page. Mirrors what a consumer writes.
  import Collapsible from '../../src/lib/custom/collapsible-compound.js';

  let { disabled = false, keepMounted = false, defaultOpen = false } = $props();
</script>

<Collapsible.Root {disabled} {defaultOpen}>
  <Collapsible.DefaultTrigger>Toggle</Collapsible.DefaultTrigger>
  <Collapsible.DefaultPanel {keepMounted}>
    <p>Panel content</p>
  </Collapsible.DefaultPanel>
</Collapsible.Root>
