import { readFileSync, readdirSync, lstatSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parse } from 'svelte/compiler';
import { components, patterns } from './selection.mjs';
import { densities, grids } from '../templates/design.mjs';
import { declaration, utility } from './style-rules.mjs';

const skip = new Set(['.git','node_modules','dist','.svelte-kit','.output','build','coverage','visual-results']);
const attr = (el,key) => el.attributes?.find(a=>a.name===key);
function literal(a) {
  const parts = Array.isArray(a?.value) ? a.value : [a?.value];
  return parts.map(p=>p?.type==='Text'?p.data:p?.expression?.type==='Literal'?String(p.expression.value):' ').join('').trim();
}
const pattern = id=>patterns.find(p=>p.id===id);
const element = n=>n.type==='Component'||n.type==='RegularElement';
function inspect(file,navigation,report) {
  const source = readFileSync(file,'utf8');
  const cssOnly = file.endsWith('.css');
  const tree = parse(cssOnly?'<style>\n'+source+'\n</style>':source,{modern:true});
  const lines = source.split('\n');
  const names = new Map();
  const namespaces = new Set();
  function warn(node,code,id,message) {
    const prior = source.slice(0,Math.max(0,node.start-(cssOnly?8:0)));
    const line = prior.split('\n').length, column = prior.length-prior.lastIndexOf('\n');
    const suggestion = pattern(id);
    const record = {file,line,column,code,message,...(suggestion?{component:suggestion.name,import:suggestion.import}:{})};
    const allow = /^\s*(?:<!--|\/\*)\s*kumo-allow ((?:KUMO|STYLE)\d+)\s*:\s*(.+?)\s*(?:-->|\*\/)\s*$/.exec(lines[line-2]??'');
    if (allow?.[1]===code && allow[2].trim()) report.exceptions.push({...record,reason:allow[2]});
    else if (code.startsWith('STYLE')) report.advice.push(record);
    else report.findings.push(record);
  }
  for (const script of [tree.instance,tree.module]) {
    for (const n of script?.content.body??[]) {
      if (n.type!=='ImportDeclaration') continue;
      const from=n.source.value;
      const kumo = from==='@dxd/kumo'||from.startsWith('@dxd/kumo/');
      const entry = components.find(c=>c.from===from);
      if (!navigation && from.startsWith('@dxd/kumo/components/') && !entry)
        warn(n,'KUMO11',null,'Jalur komponen tidak dikenal. Cek components.json.');
      for (const spec of n.specifiers) {
        const name = spec.imported?.name;
        if (!navigation && entry && spec.type!=='ImportNamespaceSpecifier' && !entry.exports.includes(name))
          warn(spec,'KUMO11',null,'Ekspor tidak ditemukan. Gunakan impor bernama dari '+from+' sesuai components.json.');
        if (kumo && spec.type==='ImportNamespaceSpecifier') namespaces.add(spec.local.name);
        names.set(spec.local.name,kumo?(name||patternName(from)):'external');
      }
    }
  }
  function patternName(from) { return patterns.find(p=>p.from===from)?.name; }
  function type(n) {
    const [base,part] = (n.name??'').split('.');
    return namespaces.has(base)?part:names.get(base)??base;
  }
  const button = n=>element(n)&&['Button','button'].includes(type(n));
  function click(n) {
    const a=attr(n,'onclick')??attr(n,'click');
    return a?source.slice(a.start,a.end):'';
  }
  function panels(n) {
    return literal(attr(n,'role'))==='tab'||/\b(?:set(?:Active)?Tab|selectTab|switchTab|setView)\s*\(|\b(?:activeTab|selectedTab|currentTab|activeView|tab|view)\s*=(?!=|>)/i.test(click(n));
  }
  function walk(n,ctx={}) {
    if (!n || typeof n!=='object') return;
    if (Array.isArray(n)) { for (const child of n) walk(child,ctx); return; }
    if (n.type==='Fragment') {
      if (!navigation) {
        const children = n.nodes.filter(element);
        const badges = children.filter(el=>type(el)==='Badge');
        const icons = children.filter(el=>['Icon','svg'].includes(type(el)) && literal(attr(el,'aria-hidden'))!=='false');
        const panels = children.filter(el=>['LayerCard','Card'].includes(type(el)) ||
          /(?:^|\s)(?:card|panel-card)(?:\s|$)/.test(literal(attr(el,'class'))));
        if (badges.length>=4) warn(badges[0],'STYLE01','status','Empat badge atau lebih dalam satu kelompok. Pertahankan status penting, pindahkan metadata ke teks.');
        if (icons.length>=3) warn(icons[0],'STYLE02',null,'Tiga ikon sejajar atau lebih. Tinjau fungsi setiap ikon dan hilangkan dekorasi berulang.');
        if (panels.length>=3 && panels.length===children.length)
          warn(panels[0],'STYLE03','layout','Seluruh kelompok berupa kartu. Tinjau apakah grid dengan divider cukup untuk data terkait.');
      }
      const row = n.nodes.filter(button);
      const panel = ctx.role==='tablist'||row.filter(panels).length>=2;
      if (row.length>=2 && !ctx.toolbar && (ctx.nav||panel||row.length>=3)) {
        const choice = panel?'panels':ctx.role==='menu'?'commands':ctx.nav||row.some(b=>attr(b,'href')||/\b(goto|navigate)\s*\(/.test(click(b)))?'routes':'actions';
        warn(row[0],'KUMO01',choice,'Deretan tombol. '+pattern(choice).useFor+'. Periksa fungsi setiap aksi.');
      }
      if (!navigation && row.filter(x=>literal(attr(x,'variant'))==='primary').length>1)
        warn(row[0],'KUMO10','actions','Beberapa tombol utama dalam satu kelompok. Sisakan satu aksi utama.');
    }
    if (element(n)) {
      const tag = type(n), role = literal(attr(n,'role'));
      const cls = [literal(attr(n,'class')), ...n.attributes.filter(a=>a.type==='ClassDirective').map(a=>a.name)].join(' ');
      const hint = /(?:^|\s)(?:tabs|tab-list|tab-bar)(?:\s|$)/.test(cls)?'tablist':
        /(?:^|\s)(?:menu|nav|navbar|nav-links|menu-items)(?:\s|$)/.test(cls)?'navigation':null;
      const nav = tag==='nav'||['navigation','tablist','menu'].includes(role)||!!hint;
      const toolbar = ['Toolbar','ButtonGroup'].includes(tag)||role==='toolbar';
      const card = ['LayerCard','Card'].includes(tag)&&(!n.name.includes('.')||namespaces.has(n.name.split('.')[0])||n.name.endsWith('.Root')) ||
        ['div','article','section'].includes(tag)&&/(?:^|\s)(?:card|panel-card)(?:\s|$)/.test(cls);
      if (button(n)) {
        if (attr(n,'href')||/\b(?:goto|navigate|location\.(?:assign|replace)|router\.(?:push|replace))\s*\(|\blocation\.(?:href|hash)\s*=(?!=)/.test(click(n)))
          warn(n,'KUMO02','routes','Tujuan URL memakai Link atau SectionNav.');
        else if (ctx.repeated && (ctx.nav||panels(n)||ctx.routes))
          warn(n,'KUMO03',ctx.role==='tablist'||ctx.tabs||panels(n)?'panels':ctx.role==='menu'?'commands':'routes','Tombol berulang untuk menu atau panel.');
      }
      if (!navigation) {
        const native = n.type==='RegularElement';
        if (button(n) && !attr(n,'aria-label') && !attr(n,'aria-labelledby') && !attr(n,'title') &&
            !n.attributes.some(a=>a.type==='SpreadAttribute')) {
          const visible = n.fragment?.nodes.filter(c=>c.type!=='Comment' && (c.type!=='Text' || c.data.trim())) ?? [];
          if (visible.length && visible.every(c=>element(c) && ['Icon','svg'].includes(type(c)) &&
              !attr(c,'aria-label') && !attr(c,'title') && !c.fragment?.nodes.some(x=>x.name==='title')))
            warn(n,'KUMO15','actions','Tombol ikon perlu nama aksi yang dapat dibaca. Tambahkan aria-label yang spesifik.');
        }
        if (native && (role==='menu'||/(?:^|\s)(?:dropdown|dropdown-menu|menu-dropdown|dropdown-panel)(?:\s|$)/.test(cls)))
          warn(n,'KUMO04','commands','Menu dropdown manual. Pertahankan akses keyboard dan fokus pemicu.');
        if (native && (tag==='dialog'||['dialog','alertdialog'].includes(role)||literal(attr(n,'aria-modal'))==='true'||/(?:^|\s)(?:modal|modal-overlay)(?:\s|$)/.test(cls)))
          warn(n,'KUMO05','modal','Modal manual. Periksa fokus, tombol Escape dan pengembalian fokus.');
        if (native && (tag==='table'||role==='table'))
          warn(n,'KUMO06','records','Tabel manual. Pertahankan header, caption dan perilaku responsif.');
        if (['div','span','small','strong'].includes(tag) && /(?:^|\s)(?:(?:status-)?badge(?:[-_][\w-]+)?|status-pill|pill)(?:\s|$)/.test(cls))
          warn(n,'KUMO07','status','Label status buatan sendiri. Gunakan variant Badge yang sesuai.');
        if (card && ctx.card) warn(n,'KUMO12','layout','Kartu bersarang. Pertimbangkan satu LayerCard dengan pemisah atau Grid.');
        for (const a of n.attributes) {
          const value=literal(a);
          if (a.type==='StyleDirective') declaration(a,a.name,value,warn);
          if (a.type!=='Attribute') continue;
          const fixed = Array.isArray(a.value) && a.value.every(part=>part.type==='Text');
          if (fixed && (
              a.name==='data-kumo-frame' || (a.name==='density' && patterns.some(p=>p.name===tag &&
                (p.from.includes('/templates/') || p.from.includes('/layouts/')) && p.name!=='AppShell')))) {
            if (!Object.hasOwn(densities,value)) warn(a,'KUMO13','composition','Density harus compact, default atau comfortable.');
          }
          if (a.name==='data-kumo-layout' && fixed && !Object.hasOwn(grids,value))
            warn(a,'KUMO14','composition','Layout harus stack, compare, split, analysis atau trio.');
          if (a.name==='class') utility(a,value,warn);
          if (a.name==='style') for (const part of value.split(';')) {
            const colon=part.indexOf(':');
            if (colon>0) declaration(a,part.slice(0,colon).trim(),part.slice(colon+1),warn);
          }
          if (['fill','stroke','color'].includes(a.name)) declaration(a,a.name,value,warn);
        }
      }
      ctx={...ctx,nav:nav||ctx.nav,role:nav?(role||hint):ctx.role,toolbar:!nav&&!ctx.nav&&(toolbar||ctx.toolbar),card:card||ctx.card};
    }
    for (const key of ['nodes','fragment','body','fallback','consequent','alternate','pending','then','catch']) {
      const loop=n.type==='EachBlock'&&key==='body';
      walk(n[key],loop?{...ctx,repeated:true,tabs:ctx.tabs||n.expression?.name==='tabs',routes:ctx.routes||/^(?:routes|tabs|navItems|menuItems|menus)$/i.test(n.expression?.name)}:ctx);
    }
  }
  walk(tree.fragment);
  function styles(nodes) {
    for (const n of nodes??[]) {
      if (n.type==='Declaration') declaration(n,n.property,n.value,warn);
      else styles(n.block?.children);
    }
  }
  if (!navigation) styles(tree.css?.children);
}
export function audit(args,navigation=false,silent=false) {
  const paths = args.filter(a=>!['--json','--strict'].includes(a));
  const seen = new Set();
  const report = {checked:0,findings:[],advice:[],exceptions:[],errors:[]};
  function visit(file) {
    const key=resolve(file);
    if (seen.has(key)) return;
    seen.add(key);
    try {
      const stat = lstatSync(file);
      if (stat.isSymbolicLink()) return;
      if (stat.isDirectory()) {
        for (const name of readdirSync(file).sort()) if (!skip.has(name)) visit(join(file,name));
      } else if (stat.isFile() && (file.endsWith('.svelte')||(!navigation && file.endsWith('.css')))) {
        inspect(file,navigation,report);
        report.checked++;
      }
    } catch(e) { report.errors.push({file,message:e.message,line:e.start?.line}); }
  }
  for (const path of paths.length?paths:['src']) visit(path);
  if (silent) return report;
  if (args.includes('--json')) console.log(JSON.stringify(report,null,2));
  else {
    for (const f of report.findings) console.log(`${f.file}:${f.line}:${f.column} [${f.code}] ${f.message}${f.import?'\n  '+f.import:''}`);
    for (const f of report.advice) console.log(f.file+':'+f.line+' ['+f.code+'] '+f.message);
    for (const e of report.errors) console.error(e.file,e.message);
    console.log(`${report.checked} file, ${report.findings.length} temuan, ${report.advice.length} saran, ${report.exceptions.length} pengecualian, ${report.errors.length} error.`);
  }
  if (report.errors.length || !report.checked) process.exitCode=2;
  else if (args.includes('--strict') && report.findings.length) process.exitCode=1;
}
