import { compositions, densities, densityName, grids } from '../templates/design.mjs';
import { existsSync, readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';

const plans = {
  dashboard: {
    page_type:'dashboard', primary_information:['Peringatan kritis','KPI periode'],
    secondary_information:['Tren','Progres tim'], contextual_information:['Waktu pembaruan'],
    primary_action:'Pilih periode', secondary_actions:[],
    layout:{desktop:'Grid KPI lalu grafik dan tabel',mobile:'Ringkasan lalu grafik dan daftar'},
    visual_priority:['Judul dan periode','Peringatan kritis','KPI','Tren','Tugas','Waktu pembaruan']
  },
  'resource-table': {
    page_type:'list', primary_information:['Identitas tugas','Status'],
    secondary_information:['Pemilik'], contextual_information:['ID','Tanggal perubahan'],
    primary_action:'Cari tugas', secondary_actions:['Filter','Ubah status'],
    layout:{desktop:'Toolbar di atas Table dan Pagination',mobile:'Cari dan filter ringkas, detail per baris'},
    visual_priority:['Judul','Cari dan filter','Identitas tugas dan status','Pemilik','Pagination','Detail']
  },
  requirements: {
    page_type:'detail', primary_information:['Nama kebutuhan','Status versi','Isi aktif','Usulan perubahan'],
    secondary_information:['Tugas terkait'], contextual_information:['Sumber','Waktu','Riwayat'],
    primary_action:'Tinjau draf jika tersedia', secondary_actions:['Edit','Duplikat'],
    layout:{desktop:'DetailLayout dengan panel aktivitas di kanan',mobile:'Satu kolom, menu di kanan nama, status di bawahnya'},
    visual_priority:['Judul','Nama kebutuhan','Status versi','Isi aktif','Usulan dan tinjauan','Tugas terkait','Riwayat']
  },
  'task-form': {
    page_type:'form', primary_information:['Judul tugas','Pemilik','Kesalahan validasi'],
    secondary_information:['Petunjuk'], contextual_information:['Status penyimpanan'],
    primary_action:'Simpan', secondary_actions:['Atur ulang'],
    layout:{desktop:'Form satu kolom dengan lebar terbatas',mobile:'Field bertumpuk, pesan dekat input'},
    visual_priority:['Judul','Field wajib dan validasi','Opsi tambahan','Simpan dan Atur ulang','Status penyimpanan']
  },
  settings: {
    page_type:'settings', primary_information:['Preferensi notifikasi','Nilai saat ini'],
    secondary_information:['Dampak perubahan'], contextual_information:['Status penyimpanan'],
    primary_action:'Simpan', secondary_actions:['Batal'],
    layout:{desktop:'Kelompok preferensi dengan Switch di kanan',mobile:'Label membungkus, Switch tetap terjangkau'},
    visual_priority:['Judul','Kelompok preferensi','Kontrol dan penjelasan','Simpan dan Batal','Status penyimpanan']
  }
};

export function plan(args,catalog) {
  const {positionals,values} = parseArgs({args,allowPositionals:true,options:{density:{type:'string'},json:{type:'boolean'}}});
  const entry = catalog.find(x=>x.slug===positionals[0]);
  if (!entry || positionals.length!==1 || !Object.hasOwn(plans,entry.slug))
    throw Error('Gunakan kumo plan dengan satu template dari '+catalog.map(x=>x.slug).join(', '));
  const initial = !values.density && existsSync('kumo.init.json')
    ? JSON.parse(readFileSync('kumo.init.json','utf8')).density : undefined;
  const mode = densityName(values.density ?? initial ?? 'default');
  const composition = compositions[entry.slug];
  const result = {template:entry.slug,page_purpose:entry.useFor,...plans[entry.slug],
    density:{mode,px:densities[mode],narrow_control_min:36,breakpoint:560},
    composition:{...composition,columns_by_min_container_px:grids[composition.layout]},
    consistency:{guide:'PAGE-DESIGN.md',header:'Page atau DetailLayout',icons:'Icon',
      border:'1px solid var(--color-kumo-line)',radius:'Ikuti variant Kumo',
      elevation:'Pertahankan shadow bawaan',verify:'Bandingkan peran yang sama pada lebar, kepadatan dan tema yang sama'},
    interaction:{states:['loading','empty','error','retry','pending','success'],
      checks:['Tab dan Shift+Tab','Escape dan pemulihan fokus','Label kontrol','Kirim tunggal','Pertahankan data ketika gagal'],
      risk:'ActionMenu danger dengan confirm yang menyebut objek serta dampak'},
    review:{guide:'UX-REVIEW.md',command:'kumo review src --json',
      inspect:['Badge dan metadata','Ikon dekoratif','Kartu berulang','Gradien','Judul berlebihan']},
    navigation:{component:'Sidebar',mobile:'Drawer',scope:'Gunakan shell yang ada'}};
  console.log(JSON.stringify(result,null,values.json ? 0 : 2));
}
