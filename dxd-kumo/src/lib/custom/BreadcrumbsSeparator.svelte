<script>
  // Breadcrumbs.Separator — 1:1 port of the upstream `Separator` member.
  // `data-kumo-part` is additive (not in upstream) so the Svelte root can
  // locate separators for the mobile condensed trail.
</script>

<span
  class="flex shrink-0 items-center text-kumo-inactive"
  aria-hidden="true"
  data-kumo-part="separator"
>
  <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M10.75 8.75L14.25 12L10.75 15.25"
    />
  </svg>
</span>
