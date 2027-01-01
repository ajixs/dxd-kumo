// Runs in Chromium. Use counts and fixed labels only, never user-facing data.
export function inspectExperience(scope) {
  const root = document.querySelector(scope);
  const visible = el => el.getClientRects().length && getComputedStyle(el).visibility==='visible' &&
    !el.closest('[aria-hidden="true"]');
  const all = selector=>[...root.querySelectorAll(selector)].filter(visible);
  const notes = new Set(), issues = new Set();
  for (const [index,el] of all('button,[role="button"]').entries()) {
    const named = el.getAttribute('aria-labelledby')?.split(/\s+/).some(ref=>document.getElementById(ref)?.textContent.trim());
    if (!named && !el.innerText.trim() && !el.getAttribute('aria-label')?.trim() && !el.title?.trim() &&
        ![...el.querySelectorAll('img[alt],svg title')].some(child=>(child.alt||child.textContent).trim()))
      issues.add('UX01 · Tombol tanpa nama #'+(index+1));
  }
  const siblings = (selector,limit,code)=>{
    const counts = new Map();
    for (const el of all(selector)) {
      const parent = el.parentElement;
      if (parent.closest('table,[role="listbox"],[role="menu"]')) continue;
      const n=(counts.get(parent)||0)+1;
      if (n>=limit) notes.add(code);
      counts.set(parent,n);
    }
  };
  siblings('[data-kumo-component="Badge"]',4,'STYLE01');
  siblings('[data-kumo-component="LayerCard"],[data-kumo-ui="card"]',3,'STYLE03');
  const sections = all('header,section,article,aside,[data-kumo-ui="card"]');
  if (sections.filter(el=>/gradient\(/.test(getComputedStyle(el).backgroundImage)).length>=2) notes.add('STYLE04');
  if (all('header').some(el=>el.getBoundingClientRect().height>innerHeight*.4) ||
      all('h1').some(el=>parseFloat(getComputedStyle(el).fontSize)>=48)) notes.add('STYLE05');
  const headings = all('h2,h3');
  if (headings.length>=4 && headings.every(el=>el.querySelector('svg[aria-hidden="true"]'))) notes.add('STYLE02');
  return {issues:[...issues],advice:[...notes]};
}

const guidance = {
  STYLE01:'Sisakan badge untuk status penting. Pindahkan ID dan waktu ke teks sekunder.',
  STYLE02:'Periksa apakah ikon membantu membedakan aksi. Hapus pengulangan dekoratif.',
  STYLE03:'Pertimbangkan grid atau divider bila semua kartu menyajikan satu kelompok data.',
  STYLE04:'Gunakan permukaan semantik Kumo. Tinjau kebutuhan gradien di beberapa bagian.',
  STYLE05:'Perkecil area judul bila status atau tindakan utama turun terlalu jauh.',
  UX:'Beri tombol nama aksi yang spesifik, misalnya aria-label pada tombol ikon.',
  DN:'Periksa profil density di template dan konfigurasi visual. Hapus override ukuran lokal.',
  LC:'Periksa urutan zona, breakpoint kontainer dan lebar panel sesuai PAGE-DESIGN.md.',
  VC:'Bandingkan peran yang ditandai. Satukan variant dan token pada komponen bersama.',
  VH:'Pastikan satu h1 terisi, urutan judul utuh dan ukuran judul anak sepadan.',
  SPACE:'Periksa pemilik padding, gap, perataan dan pembungkusan pada lebar yang gagal.',
  CLIP:'Periksa min-width, judul panjang dan susunan kolom. Uji ulang tanpa menyembunyikan overflow.',
  BASE:'Tinjau kandidat dalam dua tema. Pasang acuan hanya setelah ada persetujuan.',
  DIFF:'Bandingkan gambar dan geometri dengan acuan. Pastikan data uji dan font stabil.',
  RUN:'Periksa rute, selector ready, tema, data uji dan kesalahan di browser.'
};

function classify(issue) {
  const code = issue.match(/^(UX|DN|LC|VC|VH)\d+/)?.[0];
  if (code) return code;
  if (/Gutter|jarak|sejajar/.test(issue)) return 'SPACE';
  if (/Overflow|terpotong|Bertumpuk|di luar layar/.test(issue)) return 'CLIP';
  if (issue.startsWith('Acuan PNG')) return 'BASE';
  if (/piksel berubah|Ukuran gambar| → /.test(issue)) return 'DIFF';
  return 'RUN';
}
export function summarize(results,source,candidate) {
  const groups = new Map();
  function add(level,code,key) {
    const group = groups.get(code) ?? {level,code,fix:guidance[code] ?? guidance[code.slice(0,2)],cases:[]};
    if (!group.cases.includes(key)) group.cases.push(key);
    groups.set(code,group);
  }
  for (const row of results) {
    for (const issue of row.issues) add('error',classify(issue),row.key);
    for (const code of row.advice) add('advice',code,row.key);
  }
  const failed = results.filter(r=>r.issues.length).length;
  const blocking = failed>0 || (source && (!source.checked || source.errors.length || source.findings.length));
  const advice = [...groups.values()].some(g=>g.level==='advice') || source?.advice.length;
  return {status:blocking?'fail':candidate?'candidate':advice?'review':'pass',
    candidate,source,views:results.length,failed,withComparison:results.filter(r=>r.compared.length).length,
    groups:[...groups.values()].sort((a,b)=>a.level===b.level?a.code.localeCompare(b.code):a.level==='error'?-1:1)};
}
