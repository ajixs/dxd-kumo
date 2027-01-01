// Test only the package that a consumer receives, without app imports or network.
import assert from 'node:assert/strict';
import { execFileSync,spawnSync } from 'node:child_process';
import { mkdtempSync,mkdirSync,readFileSync,rmSync,writeFileSync } from 'node:fs';
import { resolve,join } from 'node:path';

const root = mkdtempSync(resolve('.design-test-'));
const put = (name,text)=>writeFileSync(join(root,name),text);
try {
  const tar = execFileSync(process.execPath,[process.env.npm_execpath,'pack','--silent','--pack-destination',root],{encoding:'utf8'}).trim();
  const pkg = join(root,'node_modules/@dxd/kumo');
  mkdirSync(pkg,{recursive:true});
  execFileSync('tar',['-xzf',join(root,tar),'--strip-components=1','-C',pkg]);
  const read = file=>readFileSync(join(pkg,file),'utf8');
  const components = JSON.parse(read('components.json'));
  const patterns = JSON.parse(read('patterns.json'));
  assert.ok(components.length>=53 && patterns.length>=20);
  assert.ok(read('ENFORCEMENT.md').includes('KUMO12'));
  const cli = (status,...args) => {
    const proc = spawnSync(process.execPath,[join(pkg,'cli/kumo.mjs'),...args,'--json'],{cwd:root,encoding:'utf8'});
    assert.equal(proc.status,status,proc.stderr+proc.stdout.slice(0,500));
    return JSON.parse(proc.stdout);
  };
  for (const {slug} of JSON.parse(read('gallery/catalog.json'))) {
    const plan = cli(0,'plan',slug);
    assert.equal(plan.template,slug);
    assert.ok(plan.interaction.states.includes('retry') && plan.review.command.includes('review'));
    assert.equal(plan.density.mode,'default');
    assert.ok(plan.composition.regions[0]==='header' && plan.consistency.guide==='PAGE-DESIGN.md');
    assert.ok(plan.layout.mobile && plan.layout.desktop && plan.visual_priority.length >= 4);
    assert.ok(plan.primary_action && plan.page_purpose && plan.primary_information.length);
  }
  assert.equal(spawnSync(process.execPath,[join(pkg,'cli/kumo.mjs'),'plan','unknown']).status,1);
  assert.equal(cli(0,'plan','resource-table','--density','compact').density.px.control,32);
  assert.equal(cli(0,'plan','task-form','--density','comfortable').density.px.control,40);
  assert.equal(spawnSync(process.execPath,[join(pkg,'cli/kumo.mjs'),'plan','settings','--density','toString']).status,1);
  put('kumo.init.json',JSON.stringify({density:'compact'}));
  assert.equal(cli(0,'plan','settings').density.mode,'compact');
  assert.equal(cli(0,'plan','settings','--density','comfortable').density.mode,'comfortable');
  put('Profile.svelte',`<script>import Shell from '@dxd/kumo/layouts/page';</script>
    <Shell density="dense"><div data-kumo-layout="double"></div></Shell>`);
  assert.deepEqual(cli(1,'check','--strict','Profile.svelte').findings.map(f=>f.code),['KUMO13','KUMO14']);
  for (const [query,name] of Object.entries({'komposisi halaman':'Page','menu navigasi':'SectionNav','ganti panel':'ViewTabs',
    'aksi per baris':'ActionMenu','tabel tugas':'ResourceTable','pilih status':'Select','modal':'Dialog',
    'banyak modul':'Sidebar','tabel':'Table','badge':'Badge','simpan':'Button'})) {
    const [answer] = cli(0,'suggest',query);
    assert.equal(answer.name,name,query);
    assert.ok(answer.import.includes(answer.from));
  }
  assert.deepEqual(cli(1,'suggest','zzzz'),[]);
  put('Bad.svelte',`<script lang="ts">
  import { Button as Btn, LayerCard as Panel } from '@dxd/kumo';
  import * as K from '@dxd/kumo/components/button';
  import { Nope } from '@dxd/kumo/components/badge';
  let tab: string = 'a';
  throw new Error('Do not execute');
</script>
<nav><Btn>A</Btn><button>B</button></nav>
<K.Button onclick={() => goto('/list')}>List</K.Button>
<nav>{#each links as link}<li><Btn>{link.name}</Btn></li>{/each}</nav>
<div role="menu">Ubah</div>
<dialog>Modal</dialog>
<table></table>
<span class="status-badge">Live</span>
<Panel><Panel>Nested</Panel></Panel>
<div><Btn variant="primary">Tambah</Btn><Btn variant="primary">Hapus</Btn></div>
<div><button onclick={()=>tab='a'}>A</button><Btn onclick={()=>tab='b'}>B</Btn></div>
<div class="bg-red-500 px-[13px]" style:color="#f80" style:gap="11px"></div>
<div style="color:rgb(1,2,3); padding:17px"></div>
<style>@media (min-width:30rem){div{background:#234567; margin: 1.1875rem}}</style>`);
  put('Bad.css','.x {\n  padding: 13px;\n  color: #abcdef;\n}');
  const result = cli(1,'check','--strict','Bad.svelte','Bad.css','Bad.svelte');
  assert.equal(result.checked,2);
  const codes = result.findings.map(f=>f.code);
  for (let n=1;n<=12;n++) assert.ok(codes.includes('KUMO'+String(n).padStart(2,'0')),JSON.stringify(result));
  assert.ok(result.findings.every(f=>f.line>0 && f.column>0));
  assert.ok(result.findings.some(f=>f.line===17 && f.component==='ViewTabs'));
  assert.ok(result.findings.some(f=>f.file==='Bad.css' && f.line===2 && f.code==='KUMO09'));
  assert.ok(codes.filter(c=>c==='KUMO08').length>=5);
  assert.ok(codes.filter(c=>c==='KUMO09').length>=5);
  assert.equal(cli(0,'check','Bad.svelte').errors.length,0);
  put('Good.svelte',`<script>
    import {Button} from '@dxd/kumo/components/button';
    import ActionMenu from '@dxd/kumo/patterns/actions';
    import ViewTabs from '@dxd/kumo/patterns/tabs';
  </script>
  <form><Button>Batal</Button><Button variant="primary">Simpan</Button></form>
  <div role="toolbar"><Button>A</Button><Button>B</Button><Button>C</Button></div>
  <ActionMenu items={actions} label="Aksi" />
  <ViewTabs items={tabs} label="Tampilan" />
  <div class="text-kumo-default px-[16px]" style:gap="0.5rem"></div>
  <!-- kumo-allow KUMO08: Warna merek SVG. -->
  <svg><path fill="#888"/></svg>
  <style>form{margin: 0 1.25rem; background:var(--color-kumo-base)}</style>`);
  const ok = cli(0,'check','--strict','Good.svelte');
  assert.equal(ok.findings.length,0);
  assert.equal(ok.exceptions.length,1);
  put('Decor.svelte',`<script>
    import {Badge as Tag, Button, Icon, LayerCard} from '@dxd/kumo';
  </script>
  <div><Tag>A</Tag><Tag>B</Tag><Tag>C</Tag><Tag>D</Tag></div>
  <div><Icon/><Icon/><Icon/></div>
  <div><LayerCard/><LayerCard/><LayerCard/></div>
  <h1 class="text-6xl bg-linear-to-r">Judul</h1>
  <Button aria-label="Cari"><Icon /></Button>`);
  const style = cli(0,'check','--strict','Decor.svelte');
  assert.deepEqual(style.advice.map(f=>f.code).sort(),['STYLE01','STYLE02','STYLE03','STYLE04','STYLE05']);
  put('Unlabelled.svelte','<button><svg></svg></button>');
  assert.equal(cli(1,'check','--strict','Unlabelled.svelte').findings[0].code,'KUMO15');
  assert.equal(cli(2,'review','Unlabelled.svelte').status,'incomplete');
  assert.equal(cli(0,'suggest','coba lagi')[0].name,'RequestState');
  put('Broken.svelte','<div>');
  const broken = cli(2,'check','--strict','Broken.svelte','Bad.css','missing');
  assert.equal(broken.errors.length,2);
  assert.equal(broken.checked,1);
  assert.equal(cli(2,'check','node_modules-not-present').checked,0);
  console.log('15 rules, 5 style checks, 12 suggestions, aliases, CSS, TS, exceptions and status codes OK');
} finally { rmSync(root,{recursive:true,force:true}); }
