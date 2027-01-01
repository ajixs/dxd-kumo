// One portable HTML file. Render untrusted labels and diagnostics via textContent.
export function report(meta, results, review) {
  const data = JSON.stringify({meta,results,review}).replaceAll('<','\\u003c');
  return `<!doctype html><html lang="id"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Uji visual · DXD Kumo M14</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#fafafa;color:#18181b;font:1rem/1.5 system-ui,sans-serif}
header{border-bottom:1px solid #dddfe3;background:white}
nav,main{width:min(100% - 40px,1320px);margin:auto}
nav,.line,.tools{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
nav{min-height:60px;font-size:.94rem}
nav strong{display:flex;align-items:center;gap:10px}
svg{border-radius:8px;background:#1263e5}
a{color:#1652b5;text-decoration:none}
main{padding:26px 0 40px}
h1,h2,p{margin:0}
h1{font-size:1.55rem;letter-spacing:-.03em}
h2{font-size:1.06rem}
p,small{color:#52525b}small{font-size:.82rem}
#summary{margin-top:6px}
.grid{margin-top:24px;display:grid;grid-template-columns:minmax(360px, .84fr) minmax(0,1.35fr);gap:24px;align-items:start}
section{min-width:0;background:white;border:1px solid #dddfe3;border-radius:13px;padding:20px}
table{width:100%;border-collapse:collapse;table-layout:fixed;margin:14px 0}
th,td{font-size:.875rem;padding:10px 3px;text-align:center}
th{font-weight:500}
th:first-child{width:37%;text-align:left;padding-left:0;overflow-wrap:anywhere}
tbody tr{border-top:1px solid #ececef}
button,select{background:white;color:inherit;cursor:pointer;font:inherit;font-size:.875rem;border:1px solid #d4d4d8;border-radius:7px;padding:7px 10px}
button:hover,select:hover{border-color:#075edf}
button:focus-visible,select:focus-visible{outline:3px solid #1d62d6;outline-offset:2px}
td button{display:block;width:100%;height:37px;margin:5px auto;font-size:1rem;font-weight:650;padding:0;border-color:transparent}
.pass{color:#006549;background:#def8ec}
.fail{color:#ae153d;background:#ffe5eb}
.candidate{color:#794300;background:#fff1cf}
[aria-pressed=true]{outline:2px solid #1462d9;outline-offset:1px}
#state{font-weight:600;border-radius:6px;padding:4px 9px;font-size:.875rem}
.tools{margin:14px 0;font-size:.875rem}
select{appearance:none;padding-right:32px;background:white url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%2352525b' stroke-width='1.6'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E") right 9px center no-repeat}
#frame{overflow:auto;max-height:72vh;border-radius:7px;background:#f1f2f4;border:1px solid #dddfe3}
img{display:block;max-width:100%;height:auto;margin:auto}
.zoom img{max-width:none}
#issues{white-space:pre-line;overflow-wrap:anywhere;font-size:.875rem;max-height:210px;overflow:auto;margin:10px 0}
#detail{margin-top:8px}
#note{font-size:.875rem;margin-bottom:10px}
@media(max-width:850px){.grid{grid-template-columns:100%;gap:14px}main{padding:18px 0}nav,main{width:calc(100% - 24px)}section{padding:14px}th,td{padding-block:5px}td button{height:34px}h1{font-size:1.35rem}}
@media(max-width:420px){th:first-child{width:33%}th,td{padding-inline:2px}section{padding:12px}}
#review{margin:12px 0;overflow-wrap:anywhere;font-size:.875rem}
#review summary{cursor:pointer;font-weight:600}
#review li{margin:8px 0}
#review button{display:inline;margin:0 6px 4px 0;font-size:.8rem}
</style>
<header><nav><strong><svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" stroke-width="1.6" stroke-linejoin="round"><path d="M5 10 14 5 23 10 14 15Z M5 14l9 5 9-5 M5 18l9 5 9-5"/></svg> DXD Kumo</strong><!-- gallery-link --></nav></header>
<main><div class="line"><h1>Hasil uji visual</h1><span id="state"></span></div>
<p id="summary"></p>
<details id="review"><summary id="coverage"></summary><ul id="checks"></ul></details>
<div class="grid"><section><h2>Hasil per ukuran layar</h2>
<table aria-label="Pilih tangkapan layar"><thead><tr><th>Halaman</th><th>1440</th><th>768</th><th>390</th><th>320</th></tr></thead><tbody></tbody></table>
<p id="note">Pada tiap ukuran, baris atas untuk tema gelap dan baris bawah untuk tema terang. Pilih salah satu hasil untuk melihat gambarnya.</p>
<small id="env"></small></section>
<section id="preview"><div class="line"><h2 id="title"></h2><small id="size"></small></div>
<div class="tools"><select id="mode" aria-label="Gambar yang ditampilkan"></select><button id="zoom">Ukuran asli</button></div>
<p id="issues" role="status"></p><div id="frame"><img id="image" alt=""></div><p id="detail"></p>
</section></div></main>
<script>
const {meta,results,review}=${data};
const $=id=>document.getElementById(id);
const failures=results.filter(r=>r.status==='fail');
const pages=new Map(results.map(r=>[r.id,r.label]));
const themes={dark:'Gelap',light:'Terang'};
const status=review.status==='review'?'candidate':review.status;
$('state').className=status;
$('state').textContent={fail:'Perlu perbaikan',candidate:'Kandidat acuan',review:'Ada saran',pass:results.length+' lulus'}[review.status];
const src=review.source;
$('coverage').textContent=(src?src.checked+' file · '+src.findings.length+' temuan kode · '+src.advice.length+' saran kode':'Tanpa audit kode')+' · '+review.failed+' tampilan gagal · '+review.withComparison+'/'+review.views+' tampilan dibandingkan lintas halaman';
$('review').open=review.status!=='pass';
function check(text){
  const li=document.createElement('li');
  li.textContent=text;
  $('checks').append(li);
  return li;
}
if(src){
  if(!src.checked) check('Tidak ada sumber yang diperiksa. Periksa folder aplikasi.');
  for(const f of [...src.errors,...src.findings,...src.advice]) check([f.code||'Error',f.file+(f.line?' baris '+f.line:''),f.message].join(' · '));
  if(src.exceptions.length) check(src.exceptions.length+' pengecualian audit. Periksa alasan di review.json.');
}
for(const g of review.groups){
  const li=check((g.level==='error'?'Perbaiki':'Tinjau')+' · '+g.code+' · '+g.fix);
  li.append(document.createElement('br'));
  for(const key of g.cases){
    const button=document.createElement('button');
    button.textContent=key;
    button.onclick=()=>$(key).click();
    li.append(button);
  }
}
if(!review.withComparison) check('Sertakan dua halaman dengan peran, tema dan profil setara untuk perbandingan gaya.');
if(meta.candidate) check('Kandidat belum dibandingkan dengan acuan. Tinjau sebelum menyetujui.');
if(!$('checks').childElementCount) check('Pemeriksaan otomatis selesai. Tinjau isi, urutan baca dan interaksi secara manual.');
$('summary').textContent=pages.size+' halaman · 4 lebar layar · 2 tema';
$('env').textContent='Chromium '+meta.browser+' · '+meta.platform+' · '+new Date(meta.generated).toLocaleString('id-ID');
let selected;
function update(){
  const mode=$('mode').value;
  const png=selected[mode];
  $('frame').hidden=!png;
  if(png) $('image').src='data:image/png;base64,'+png;
  $('image').alt=selected.label+' '+selected.width+' px '+themes[selected.theme];
  $('frame').scrollTo(0,0);
  $('detail').textContent=mode==='diff'?'Area merah menunjukkan piksel yang berubah.':'';
}
function show(r){
  selected=r;
  for(const b of document.querySelectorAll('td button')) b.setAttribute('aria-pressed',String(b.id===r.key));
  $('title').textContent=r.label;
  $('size').textContent=r.width+' px · '+themes[r.theme];
  $('mode').replaceChildren(new Option('Hasil terbaru','actual'));
  if(r.before) $('mode').add(new Option('Acuan','before'));
  if(r.diff) $('mode').add(new Option('Perbedaan','diff'));
  $('mode').disabled=!r.diff;
  $('issues').textContent=[r.environment,r.pixels===undefined?(meta.candidate?'Kandidat acuan':''):r.pixels+' piksel berubah',...r.issues,...r.advice.map(code=>'Tinjau '+code+' · '+review.groups.find(g=>g.code===code).fix),
    r.compared?.length?'Peran lintas halaman · '+r.compared.join(', '):
      r.frames?'Belum ada peran setara di halaman lain':'Tanpa kontrak halaman M9–M11'].filter(Boolean).join('\\n');
  $('zoom').disabled=!r.actual;
  update();
}
$('zoom').onclick=()=>{$('zoom').textContent=$('frame').classList.toggle('zoom')?'Sesuaikan lebar':'Ukuran asli'};
$('mode').onchange=update;
const table=document.querySelector('tbody');
for(const [id,label] of pages){
  const tr=table.insertRow();
  const th=document.createElement('th');th.scope='row';th.textContent=label;tr.append(th);
  for(const width of [1440,768,390,320]){
    const td=tr.insertCell();
    for(const r of results.filter(x=>x.id===id&&x.width===width)){
      const b=document.createElement('button');b.id=r.key;b.className=r.status;
      b.textContent={pass:'✓',fail:'!',candidate:'○'}[r.status];
      b.title=label+' · '+width+' px · '+themes[r.theme]+' · '+({pass:'Lulus',fail:'Gagal',candidate:'Kandidat'})[r.status];
      b.setAttribute('aria-label',b.title);
      b.onclick=()=>{show(r);if(innerWidth<=850)$('preview').scrollIntoView({block:'start'})};
      td.append(b);
    }
  }
}
show(failures[0]||results[0]);
</script></html>`;
}
