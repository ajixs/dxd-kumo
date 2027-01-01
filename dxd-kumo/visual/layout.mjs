// Runs inside Chromium. Keep findings free of user data (no text or values).
export function inspectLayout({scope, rows, gutters}) {
  const root = document.querySelector(scope);
  if (!root) throw Error('Area pemeriksaan tidak ditemukan');
  const issues = new Set();
  const metrics = {};
  const visible = el => {
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && getComputedStyle(el).visibility === 'visible';
  };
  const all = selector => selector ? [...root.querySelectorAll(selector)].filter(visible) : [];
  const box = el => el.getBoundingClientRect();
  const round = n => Math.round(n * 10) / 10;
  const measure = (key, value) => { metrics[key] = round(value); };
  const doc = document.documentElement;
  if (doc.scrollWidth > doc.clientWidth + 1) issues.add('Overflow halaman +' + (doc.scrollWidth - doc.clientWidth) + ' px');
  if (!visible(root)) issues.add('Area pemeriksaan tidak terlihat');
  // Check the rendered page, independent of component boundaries and shell headings.
  const headings = [...root.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(el =>
    el.getClientRects().length && getComputedStyle(el).visibility === 'visible' &&
    !el.closest('dialog,[role="dialog"],[aria-hidden="true"]'));
  const titles = headings.filter(el => el.localName === 'h1' && visible(el));
  if (titles.length !== 1) issues.add('VH01 · Perlu satu h1 terlihat, ditemukan ' + titles.length);
  let previous = 0;
  const parents = [];
  for (const [index, el] of headings.entries()) {
    const level = Number(el.localName[1]);
    const id = el.localName + ' #' + (index + 1);
    const named = el.getAttribute('aria-labelledby')?.split(/\s+/)
      .some(ref => document.getElementById(ref)?.textContent.trim());
    if (!el.innerText.trim() && !el.getAttribute('aria-label')?.trim() && !named &&
        ![...el.querySelectorAll('img[alt]')].some(img => img.alt.trim()))
      issues.add('VH02 · Judul kosong ' + id);
    if (level > previous + 1) issues.add('VH03 · Tingkat judul terlewat sebelum ' + id);
    const size = parseFloat(getComputedStyle(el).fontSize);
    if (size > parents[level - 1] + 0.5)
      issues.add('VH04 · Ukuran judul melebihi induk ' + id);
    parents.length = level;
    parents[level] = size;
    previous = level;
  }
  const controls = 'button, input:not([type=hidden]), textarea, select, a[href], [role=button], [role=switch], [role=combobox]';
  const measured = all('h1,h2,h3,header,section,form,article,aside,table,' + controls);
  const counts = {};
  for (const el of measured) {
    const tag = el.localName;
    const id = tag + ' ' + (counts[tag] = (counts[tag] || 0) + 1);
    const r = box(el);
    for (const k of ['x','y','width','height']) measure(id + ' ' + k, r[k]);
    if (r.left < -1 || r.right > doc.clientWidth + 1) issues.add(id + ' di luar layar');
  }
  for (const [i, el] of [root, ...all('*')].entries()) {
    if (!(el instanceof HTMLElement) || el.matches('input,textarea,select') || !el.clientWidth) continue;
    const style = getComputedStyle(el);
    const dx = el.scrollWidth - el.clientWidth;
    const dy = el.scrollHeight - el.clientHeight;
    const clipped = v => v === 'hidden' || v === 'clip';
    const name = el.localName + ' #' + i;
    if ((dx > 1 && clipped(style.overflowX)) || (dy > 1 && clipped(style.overflowY))) {
      issues.add((el.textContent.trim() ? 'Teks terpotong ' : 'Konten terpotong ') + name);
    } else if (dx > 1 && (el === root || el.matches('table,form,article,section'))) {
      issues.add('Overflow ' + name + ' +' + dx + ' px');
    }
  }
  const targets = all(controls + ',h1,h2,h3');
  for (const [i, a] of targets.entries()) {
    const r = box(a);
    for (let j = i + 1; j < targets.length; j++) {
      const b = targets[j];
      if (a.contains(b)) continue;
      const s = box(b);
      if (Math.min(r.right,s.right) - Math.max(r.left,s.left) > 1 &&
          Math.min(r.bottom,s.bottom) - Math.max(r.top,s.top) > 1)
        issues.add('Bertumpuk ' + a.localName + ' #' + i + ' / ' + b.localName + ' #' + j);
    }
  }
  for (const [i, el] of all(rows).entries()) {
    const rects = [...el.children].filter(visible).map(box);
    for (let j = 1; j < rects.length; j++) {
      const a = rects[j-1], b = rects[j];
      const key = 'Baris ' + (i+1) + '.' + j;
      const same = Math.min(a.bottom,b.bottom) - Math.max(a.top,b.top) > 1;
      const gap = same ? Math.max(b.left-a.right, a.left-b.right) : Math.max(b.top-a.bottom, a.top-b.bottom);
      measure(key + ' jarak',gap);
      if (gap < 7.5) issues.add(key + ' jarak ' + round(gap) + ' px (<8)');
      if (same) {
        const shift = Math.abs((a.top+a.bottom-b.top-b.bottom)/2);
        measure(key + ' selisih tengah',shift);
        if (shift > 2) issues.add(key + ' tidak sejajar (' + round(shift) + ' px)');
      }
    }
  }
  for (const [i, el] of all(gutters).entries()) {
    const css = getComputedStyle(el);
    const expected = Math.max(16, Math.min(24, el.parentElement.clientWidth * 0.05));
    for (const side of ['Left','Right']) {
      const px = parseFloat(css['padding' + side]);
      measure('Gutter ' + i + ' ' + side, px);
      if (Math.abs(px - expected) > 1) issues.add('Gutter ' + side + ' ' + round(px) + ' px, target ' + round(expected));
    }
  }
  return {issues:[...issues], metrics};
}
