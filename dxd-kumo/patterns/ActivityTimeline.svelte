<script>
  let { events = [], class: klass = '' } = $props();
</script>

<div class={klass}>
    {#if events?.length}
      <ol>
        {#each events as event}
          <li>
            <p>{event.label}</p>
            <time class="muted" datetime={event.at}>{event.time}</time>
          </li>
        {/each}
      </ol>
    {:else}
      <p class="muted">Belum ada aktivitas.</p>
    {/if}
</div>

<style>
  p { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
  .muted { font-size: 0.75rem; color: var(--text-color-kumo-subtle); }
  ol { list-style: none; padding: 0; margin: 0.75rem 0 0; }
  li { position: relative; padding-inline-start: 1.25rem; }
  li:not(:last-child) { padding-bottom: 0.875rem; }
  li:not(:last-child)::before {
    content: ''; position: absolute; top: 0.65rem; bottom: -0.65rem; inset-inline-start: 3px;
    border-inline-start: 1px solid var(--color-kumo-line);
  }
  time { display: block; margin-top: 0.125rem; }
  li::after {
    content: ''; position: absolute; top: 0.4rem; inset-inline-start: 0;
    width: 7px; height: 7px; border-radius: 50%; background: var(--text-color-kumo-subtle);
  }
</style>
