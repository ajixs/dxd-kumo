<script>
  import { getContext } from 'svelte';

  /**
   * Renders its children snippet with the enclosing `Field` context.
   *
   * Needed because a snippet is a closure over the component that DECLARES it,
   * so `getContext('field')` inside a snippet belonging to the component that
   * also renders `<Field>` sees the outer tree, not that Field. Instantiating a
   * real child component inside `<Field>` gets the right context, which is how
   * `InputControl` / `InputAreaControl` already do it.
   */
  let { children } = $props();

  const field = getContext('field');
</script>

{@render children?.({ describedBy: field?.describedBy, id: field?.id, errorId: field?.errorId })}
