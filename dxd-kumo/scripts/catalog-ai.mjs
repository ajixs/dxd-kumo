// Verify real public exports with the Svelte parser. Never execute app code.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { parse } from 'svelte/compiler';
const read = file => readFileSync(file,'utf8');
const manifest = JSON.parse(read('package.json'));
const doc = new Set([...read('AGENTS-KOMPONEN.md').matchAll(/^## (.+)$/gm)].map(m=>m[1]));
const uses = {
  autocomplete:'Saran otomatis saat mengetik pencarian',
  badge:'Label status, versi, tag, pill atau hitungan singkat',
  banner:'Pesan penting menetap di halaman',
  breadcrumbs:'Jejak hierarki navigasi halaman',
  button:'Jalankan aksi langsung seperti Tambah, Simpan atau Batal',
  'button-group':'Kelompok perintah terkait pada toolbar editor',
  chart:'Grafik data, deret waktu dan peta',
  checkbox:'Memilih beberapa opsi independen',
  'clipboard-text':'Teks dengan aksi salin ke clipboard',
  'cloudflare-logo':'Identitas merek Cloudflare',
  code:'Menampilkan kode dan penyorotan sintaks',
  collapsible:'Buka atau lipat rincian tambahan',
  combobox:'Cari lalu pilih opsi dari daftar panjang',
  'command-palette':'Pencarian perintah dengan keyboard',
  'date-picker':'Pilih satu tanggal',
  'date-range-picker':'Pilih rentang tanggal',
  'delete-resource':'Konfirmasi penghapusan entri',
  dialog:'Modal konfirmasi atau tugas singkat dengan pengelolaan fokus',
  dropdown:'Menu perintah dari pemicu dropdown',
  empty:'Keadaan tanpa data atau hasil pencarian kosong',
  field:'Label, bantuan dan validasi formulir',
  flow:'Diagram alur dan relasi antarlangkah',
  grid:'Tata letak kolom responsif',
  icon:'Ikon antarmuka',
  'inline-copy-text':'Salin teks di dalam kalimat',
  input:'Masukan teks, angka atau teks panjang',
  'input-group':'Masukan dengan awalan atau akhiran',
  label:'Nama bidang formulir',
  'layer-card':'Kelompok konten dengan bagian terkait dalam satu kartu',
  'layer-dialog':'Dialog dengan konten berlapis',
  link:'Tautan satu tujuan URL',
  loader:'Proses memuat dan kerangka konten',
  'locale-provider':'Pengaturan bahasa dan lokal komponen',
  meter:'Indikator nilai dalam rentang',
  'page-header':'Judul halaman dengan area aksi',
  pagination:'Navigasi halaman hasil tabel',
  popover:'Konten kontekstual dari pemicu',
  radio:'Pilih satu dari sedikit opsi yang selalu terlihat',
  'resource-list':'Daftar sumber daya dengan judul dan aksi',
  select:'Pilih satu nilai filter atau status dari daftar ringkas',
  'sensitive-input':'Masukan data sensitif dengan tampilan tersamarkan',
  sidebar:'Navigasi banyak modul dan submenu aplikasi',
  slider:'Geser untuk mengatur nilai',
  surface:'Permukaan latar bagian halaman',
  switch:'Aktifkan atau nonaktifkan pengaturan',
  table:'Tabel perbandingan data baris dan kolom',
  'table-of-contents':'Daftar isi dan navigasi judul dalam dokumen',
  tabs:'Pindah panel lokal dengan navigasi keyboard',
  'tag-input':'Masukkan beberapa tag',
  text:'Tipografi dan hierarki teks',
  toast:'Umpan balik sementara setelah aksi',
  toolbar:'Kumpulan alat atau perintah editor',
  tooltip:'Penjelasan singkat pada fokus atau hover'
};
const list = readdirSync('src/lib/components').filter(f=>f.endsWith('.js')).sort().map(file=>{
  const slug = file.slice(0,-3);
  const tree = parse('<script>'+read('src/lib/components/'+file)+'</script>', {modern:true});
  const names = tree.instance.content.body.flatMap(n=>n.type==='ExportNamedDeclaration'
    ? n.specifiers.map(s=>s.exported.name) : []);
  const name = names[0];
  if (!uses[slug] || !name || !manifest.exports['./components/*']) throw Error('Periksa '+file);
  const title = ({Toasty:'Toast',RadioGroup:'Radio'})[name] || name;
  return {name, from:'@dxd/kumo/components/'+slug, useFor:uses[slug],
    ...(doc.has(title)?{doc:'AGENTS-KOMPONEN.md#'+title.toLowerCase()}:{}),exports:names};
});
const patterns = [
  ['routes','SectionNav','patterns/navigation','Menu berpindah URL atau hash','menu navigasi|route|url|button berjajar|menu horizontal|navigasi halaman|link menu','ViewTabs bila hanya panel lokal berganti'],
  ['modules','Sidebar','components/sidebar','Navigasi banyak modul dan submenu','sidebar|banyak menu|banyak modul|submenu|menu samping|drawer','SectionNav untuk sedikit tujuan setara'],
  ['panels','ViewTabs','patterns/tabs','Beralih panel lokal tanpa mengubah halaman','tabs|tab|tablist|panel lokal|pindah panel|ganti panel|menu tab','SectionNav bila setiap entri punya URL'],
  ['choice','Select','components/select','Memilih satu nilai dari daftar ringkas','filter|pilih nilai|dropdown pilihan|status filter|pilih status','Combobox untuk pencarian'],
  ['search','Combobox','components/combobox','Mencari opsi dari daftar panjang','cari opsi|pilih dengan pencarian|daftar panjang|searchable select','Select untuk daftar ringkas'],
  ['actions','ActionMenu','patterns/actions','Aksi sekunder pada baris atau objek','aksi baris|aksi tambahan|menu aksi|titik tiga|opsi baris|row actions|menu per baris|aksi per baris','Button untuk aksi utama'],
  ['commands','DropdownMenu','components/dropdown','Menu perintah kustom dengan keyboard','dropdown|menu perintah|menu manual','Select untuk memilih nilai'],
  ['direct','Button','components/button','Menjalankan perintah langsung','simpan|batal|aksi utama|konfirmasi langsung','Link untuk tujuan URL'],
  ['modal','Dialog','components/dialog','Konfirmasi atau proses singkat di modal','modal|dialog|konfirmasi tindakan','Popover untuk bantuan nonmodal'],
  ['records','Table','components/table','Membandingkan baris data','tabel|kolom|table|baris data','ResourceTable jika membutuhkan halaman daftar lengkap'],
  ['status','Badge','components/badge','Label pendek untuk status atau versi','badge|label status|status tugas|pill','Banner untuk informasi panjang'],
  ['layout','Grid','components/grid','Mengatur bagian halaman tanpa kartu bersarang','card nested|kartu bersarang|layout|grid|card dalam card','LayerCard untuk satu kelompok konten'],
  ['history','ActivityTimeline','patterns/timeline','Riwayat peristiwa berurutan','aktivitas|timeline|riwayat versi','Table untuk perbandingan'],
  ['shell','AppShell','layouts/app-shell','Kerangka aplikasi baru dengan sidebar responsif','kerangka aplikasi|app shell','Gunakan layout induk bila sudah ada'],
  ['request','RequestState','patterns/request-state','Status pemuatan, kosong, gagal dan coba lagi','loading|retry|empty state|error state|coba lagi|memuat data','Gunakan role status untuk hasil simpan'],
  ['composition','Page','layouts/page','Judul bersama dan susunan isi responsif','komposisi halaman|layout tiga kolom|layout dua kolom|kepadatan halaman','DetailLayout untuk objek dengan aktivitas'],
  ['detail','DetailLayout','layouts/detail','Detail entri dengan panel samping','detail entri|detail objek','Requirements untuk kebutuhan berversi']
].map(([id,name,path,useFor,terms,alternative])=>({id,name,from:'@dxd/kumo/'+path,useFor,terms:terms.split('|'),alternative}));
for (const {slug,name,useFor,label} of JSON.parse(read('gallery/catalog.json'))) {
  patterns.push({id:'page-'+slug,name,from:'@dxd/kumo/templates/'+slug,useFor,terms:[label.toLowerCase(),slug],sample:'gallery/samples/'+name+'.svelte'});
}
for (const p of patterns) {
  const entry = list.find(c=>c.from===p.from);
  if (entry && !entry.exports.includes(p.name)) throw Error(p.from);
  if (!entry && !read(manifest.exports[p.from.replace('@dxd/kumo','.')])) throw Error(p.from);
  p.import = 'import '+(entry?'{ '+p.name+' }':p.name)+" from '"+p.from+"';";
  if (p.sample && !read(p.sample).includes(p.from)) throw Error(p.sample);
}
for (const [file,entries] of [['components.json',list],['patterns.json',patterns]]) {
  const json = JSON.stringify(entries,null,2)+'\n';
  if (process.argv.includes('--check')) {
    if (read(file)!==json) throw Error(file+' basi. Jalankan npm run catalog:ai');
  } else writeFileSync(file,json);
  console.log(file, entries.length);
}
