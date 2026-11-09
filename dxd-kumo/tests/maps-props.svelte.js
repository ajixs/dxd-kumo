// Granular reactive props for mounting Svelte components directly in tests
// with per-property updates (testing-library's rerender replaces the whole
// props object, which invalidates every prop read).
export function createProps(initial) {
  const props = $state(initial);
  return props;
}
