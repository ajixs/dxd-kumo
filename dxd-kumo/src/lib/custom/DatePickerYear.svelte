<script>
  // Autocomplete year input used by the DatePicker dropdown caption layout.
  // Replaces a plain <select> so operators can type a year directly instead
  // of scrolling a long list: type digits to filter, Enter/click to commit,
  // Escape to cancel.

  let { year, years, onselect, class: klass = '' } = $props();

  let open = $state(false);
  let query = $state('');
  let active = $state(-1);
  let rootEl = $state(undefined);
  let inputEl = $state(undefined);

  const matches = $derived.by(() => {
    const q = query.trim();
    const list = q ? years.filter((y) => String(y).includes(q)) : years;
    // Nearest to the current year first: without a query, show the
    // chronological order the plain select had.
    return list;
  });

  const activeMatch = $derived(
    active >= 0 && active < matches.length ? matches[active] : undefined,
  );

  function commit(y) {
    if (y == null) return;
    if (y !== year) onselect?.(y);
    open = false;
    query = '';
    active = -1;
  }

  function handleKey(e) {
    if (e.key === 'Escape') {
      open = false;
      query = '';
      active = -1;
      e.currentTarget.blur();
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        open = true;
        return;
      }
      const delta = e.key === 'ArrowDown' ? 1 : -1;
      const next = Math.min(Math.max(active + delta, 0), matches.length - 1);
      active = matches.length ? next : -1;
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      commit(activeMatch ?? matches[0]);
      return;
    }
    if (!open) open = true;
  }

  function handleInput(e) {
    query = e.currentTarget.value.replace(/\D/g, '').slice(0, 4);
    active = 0;
    open = true;
  }
</script>

<div
  class="relative {klass}"
  bind:this={rootEl}
  onfocusout={(e) => {
    if (rootEl && !rootEl.contains(e.relatedTarget)) {
      open = false;
      query = '';
      active = -1;
    }
  }}
>
  <input
    bind:this={inputEl}
    type="text"
    inputmode="numeric"
    role="combobox"
    aria-expanded={open ? 'true' : 'false'}
    aria-label="Select year"
    aria-autocomplete="list"
    class="text-base font-medium text-kumo-default flex h-7 w-14 items-center gap-1 rounded-md ps-2 pe-1 bg-transparent cursor-text relative z-1 hover:bg-kumo-control focus:outline-none focus-visible:ring-2 focus-visible:ring-kumo-brand"
    value={query !== '' ? query : String(year)}
    onfocus={() => {
      open = true;
      active = -1;
      inputEl?.select();
    }}
    oninput={handleInput}
    onkeydown={handleKey}
  />
  {#if open && matches.length}
    <ul
      class="absolute start-0 top-full z-20 mt-1 max-h-56 w-32 overflow-y-auto rounded-md bg-kumo-base p-1 text-sm shadow-md outline outline-kumo-line"
      role="listbox"
    >
      {#each matches as y, i (y)}
        <li role="option" aria-selected={y === year ? 'true' : 'false'}>
          <button
            type="button"
            class="block w-full rounded-sm px-2 py-1 text-start {y === year
              ? 'font-medium text-kumo-link'
              : 'text-kumo-default'} {i === active ? 'bg-kumo-control' : ''} hover:bg-kumo-control"
            onclick={() => commit(y)}
            onpointerenter={() => (active = i)}
          >
            {y}
          </button>
        </li>
      {/each}
    </ul>
  {/if}
</div>
