<script>
  // AutocompleteContent — popup dropdown Autocomplete dengan absolute positioning.
  // Parity upstream: bg-kumo-control, rounded-lg, shadow, ring, max-h 24rem.
  // Popup overlay content (bukan push flow) via transform dari anchor input.
  import { cn } from '../../utils/cn.js';

  let { className = '', children } = $props();

  // Use action (fires synchronously on mount) instead of bind:this + $effect
  // to guarantee el is available immediately when we need it.
  function positionPopup(el) {
    let timer = 0;
    let observer = null;

    const findAnchor = () =>
      el.previousElementSibling?.querySelector?.('input[type=text]') ?? undefined;

    const place = () => {
      const anchorEl = findAnchor();
      if (!anchorEl || !anchorEl.isConnected) return;
      const r = anchorEl.getBoundingClientRect();
      if (!r.width && !r.height) return;
      const x = Math.round(r.left);
      const h = el.offsetHeight || 160; // fallback height
      const vh = window.innerHeight;
      let y = Math.round(r.bottom + 4);
      let placedAbove = false;
      const above = Math.round(r.top - h - 4);
      if (y + h > vh - 8 && above > 8) {
        y = above;
        placedAbove = true;
      }
      el.style.setProperty('position', 'fixed');
      el.style.setProperty('left', '0px');
      el.style.setProperty('top', '0px');
      el.style.setProperty('transform', `translate(${x}px, ${y}px)`);
      el.dataset.kumoPlaced = String(placedAbove ? 'above' : 'below');
    };

    // Initial placement
    place();

    // Observe anchor for scroll/resize
    const anchorEl = findAnchor();
    if (anchorEl) {
      observer = new MutationObserver(place);
      observer.observe(anchorEl, { attributes: true, attributeFilter: ['style', 'class'] });
    }

    // Periodic placement for scroll / resize
    timer = window.setInterval(place, 200);

    return {
      destroy() {
        window.clearInterval(timer);
        observer?.disconnect();
      },
    };
  }
</script>

<div
  use:positionPopup
  role="listbox"
  class={cn(
    'flex flex-col',
    'max-h-[min(var(--available-height,24rem),24rem)] min-w-[var(--anchor-width,auto)]',
    'py-1.5',
    'bg-kumo-control text-kumo-default',
    'rounded-lg shadow-lg ring ring-kumo-line',
    'outline-none',
    'z-50',
    className,
  )}
  data-kumo-component="Autocomplete"
  data-kumo-part="content"
>
  {@render children?.()}
</div>
