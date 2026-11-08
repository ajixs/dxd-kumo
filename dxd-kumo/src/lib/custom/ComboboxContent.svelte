<script>
  // ComboboxContent — 1:1 port dari upstream Combobox.Content
  // (combobox.tsx:202-270). Portal + Positioner + Popup digabung karena
  // bits-ui Content sudah merangkap keduanya (PopperLayer).
  //
  // POSITIONING WORKAROUND (bits-ui 2.20.3): Combobox.Trigger tidak mendaftarkan
  // triggerNode ke FloatingRoot, jadi isPositioned tetap false dan wrapper duduk
  // di translate(0,-200%). Kita hitung posisi dari anchor terdaftar dan tulis ke
  // wrapper floating. Library menulis ulang atribut style secara reaktif, jadi
  // koreksi dipertahankan lewat MutationObserver (bukan rAF — rAF mati saat tab
  // tidak visible), plus setTimeout berkala untuk scroll/resize.
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';

  let {
    children,
    class: klass = '',
    className = '',
    align = 'start',
    side = 'bottom',
    sideOffset = 4,
    alignOffset = undefined,
    container = undefined,
    anchor = undefined,
    avoidCollisions = undefined,
    collisionBoundary = undefined,
    collisionPadding = undefined,
    sticky = undefined,
    hideWhenDetached = undefined,
    strategy = undefined,
    updatePositionStrategy = undefined,
    ...rest
  } = $props();

  const ctxRoot = getContext('kumo-combobox') ?? {};
  const resolvedAnchor = $derived(anchor ?? ctxRoot.anchorEl ?? undefined);

  // Registry global re-placer: satu interval modul-level yang memanggil semua
  // place() popup terbuka. Tahan terhadap effect cleanup/restart Svelte.
  const placers = new Set();
  let keepalive = 0;
  const registerPlacer = (fn) => {
    placers.add(fn);
    if (!keepalive) keepalive = window.setInterval(() => placers.forEach((f) => f()), 200);
  };
  const unregisterPlacer = (fn) => {
    placers.delete(fn);
    if (!placers.size && keepalive) {
      window.clearInterval(keepalive);
      keepalive = 0;
    }
  };

  // Anchor dicari ulang tiap saat: elemen trigger bisa diganti saat re-render,
  // jadi referensi element yang disimpan bisa putus (isConnected=false) ATAU
  // menunjuk elemen lama yang masih connected. Marker DOM current-root selalu
  // menang; stored anchor hanya fallback.
  const findAnchor = () => {
    const rootId = ctxRoot.id;
    if (rootId) {
      const el =
        // trigger-input wrapper (full-width input, bukan caret button)
        document.querySelector(`[data-kumo-cb-root="${rootId}"][data-kumo-part="trigger-input"]`) ??
        // multiple-with-input container (chips + inline input)
        document.querySelector(`[data-kumo-cb-root="${rootId}"][data-kumo-part="trigger-multiple"]`) ??
        // generic trigger button
        document.querySelector(`[data-kumo-cb-root="${rootId}"][data-kumo-part="trigger"]`) ??
        // caret/fallback anchor element
        document.querySelector(`[data-kumo-cb-root="${rootId}"]`);
      if (el?.isConnected) return el;
    }
    return resolvedAnchor?.isConnected ? resolvedAnchor : undefined;
  };

  const classes = $derived(
    cn(
      'flex flex-col',
      'max-h-[min(var(--bits-floating-available-height),24rem)] max-w-(--bits-floating-available-width) py-1.5',
      'bg-kumo-base text-kumo-default',
      'rounded-lg shadow-lg ring ring-kumo-line',
      klass,
      className,
    ),
  );

  let contentEl = $state(null);

  $effect(() => {
    const el = contentEl;
    if (!el) return;

    let applying = false;
    let timer = 0;
    let observer = null;

    const place = () => {
      const anchorEl = findAnchor();
      const wrap = el.closest('[data-bits-floating-content-wrapper]');
      if (!wrap || !anchorEl || !anchorEl.isConnected) return;
      const r = anchorEl.getBoundingClientRect();
      if (!r.width && !r.height) return;
      applying = true;
      const x = Math.round(align === 'end' ? r.right - wrap.offsetWidth : r.left);
      const h = wrap.offsetHeight;
      const vh = window.innerHeight;
      let y = Math.round(r.bottom + (sideOffset ?? 0));
      let placedAbove = false;
      const above = Math.round(r.top - h - (sideOffset ?? 0));
      if (y + h > vh - 8 && above > 8) {
        y = above;
        placedAbove = true;
      }
      const s = wrap.style;
      s.setProperty('position', 'fixed', 'important');
      s.setProperty('left', '0px', 'important');
      s.setProperty('top', '0px', 'important');
      s.setProperty('transform', `translate(${x}px, ${y}px)`, 'important');
      s.setProperty('--bits-floating-anchor-width', `${r.width}px`, 'important');
      s.setProperty('--bits-floating-available-width', `${Math.max(0, window.innerWidth - x - 8)}px`, 'important');
      // Ruang vertikal popup mengikuti sisi aktif: bawah = vh - y, atas = y.
      s.setProperty(
        '--bits-floating-available-height',
        `${placedAbove ? Math.max(120, y - 8) : Math.max(120, vh - y - 8)}px`,
        'important',
      );
      applying = false;
      el.dataset.kumoCbPlace = String(Date.now());
    };

    const attach = () => {
      const wrap = el.closest('[data-bits-floating-content-wrapper]');
      if (!wrap) return false;
      place();
      observer?.disconnect();
      observer = new MutationObserver(() => {
        if (!applying) place();
      });
      observer.observe(wrap, { attributes: true, attributeFilter: ['style', 'class', 'data-state'] });
      // keepalive: rect anchor berubah (scroll/layout) tanpa style mutation —
      // re-place berkala selama popup terbuka (rAF mati saat tab hidden).
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(place, 200);
      return true;
    };

    // frame-step sampai wrapper portal tersedia (tanpa rAF)
    let tries = 0;
    const step = () => {
      if (attach() || ++tries > 40) return;
      timer = window.setTimeout(step, 16);
    };
    step();

    // Keepalive jangan digantungkan pada effect lifecycle: Svelte dapat memanggil
    // cleanup saat dependency lain rerun dan interval tak pernah di-start ulang
    // (step() sudah selesai). Daftarkan re-placer ke registry global modul;
    // popup mendaftar saat mount, unregister saat unmount.
    registerPlacer(place);
    observer = new MutationObserver(() => {
      if (!applying) place();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class'] });

    return () => {
      unregisterPlacer(place);
      window.clearInterval(timer);
      observer?.disconnect();
    };
  });
</script>

<BitsCombobox.Portal to={container}>
  <BitsCombobox.Content
    bind:ref={contentEl}
    {align}
    {sideOffset}
    {alignOffset}
    {side}
    {avoidCollisions}
    {collisionBoundary}
    {collisionPadding}
    {sticky}
    {hideWhenDetached}
    {strategy}
    {updatePositionStrategy}
    customAnchor={resolvedAnchor}
    class={classes}
    data-kumo-component="Combobox"
    data-kumo-part="popup"
    style="min-width: var(--bits-floating-anchor-width);"
    {...rest}
  >
    {#if children}
      {@render children()}
    {/if}
  </BitsCombobox.Content>
</BitsCombobox.Portal>
