import { densities, grids, compositions } from '../templates/design.mjs';

export function designRules(scope, {density,template} = {}) {
  if (density !== undefined && !Object.hasOwn(densities,density)) throw Error('Density visual tidak dikenal');
  if (template !== undefined && !Object.hasOwn(compositions,template)) throw Error('Template visual tidak dikenal');
  return {scope,density,template,densities,grids,compositions};
}

// Runs inside the page. Collect only style properties and explicit role names.
export function inspectDesign({scope,density,template,densities,grids,compositions}) {
  const root = document.querySelector(scope);
  const box = el => el.getBoundingClientRect();
  const css = el => getComputedStyle(el);
  const visible = el => box(el).width > 1 && box(el).height > 1 && css(el).visibility === 'visible';
  const frames = [root,...root.querySelectorAll('[data-kumo-frame]')]
    .filter(el=>el.hasAttribute('data-kumo-frame') && visible(el));
  const issues = new Set();
  const roles = [];
  const unit = parseFloat(css(document.documentElement).fontSize)/16;
  const near = (a,b) => Math.abs(a-b)<=1;
  const check = (name,actual,target) => {
    if (!near(actual,target)) issues.add(name+' '+Math.round(actual*10)/10+' px, target '+target+' px');
  };
  if ((density || template) && frames.length!==1) issues.add('DN01 · Perlu satu data-kumo-frame untuk kontrak halaman');
  for (const frame of frames) {
    const mode = frame.dataset.kumoFrame;
    if (!Object.hasOwn(densities,mode) || (density && density!==mode))
      issues.add('DN01 · Kepadatan tidak sesuai rencana');
    if (!Object.hasOwn(densities,mode)) continue;
    const all = selector=>[...frame.querySelectorAll(selector)].filter(el=>visible(el) && el.closest('[data-kumo-frame]')===frame);
    const size = densities[mode];
    const container = frame.parentElement;
    const width = (container.clientWidth-parseFloat(css(container).paddingLeft)-parseFloat(css(container).paddingRight))/unit;
    const narrow = width<=560;
    const touch = narrow || matchMedia('(pointer: coarse)').matches;
    const target = (touch ? Math.max(36,size.control) : size.control)*unit;
    const gap = (width>=640 ? size.wide : size.section)*unit;
    const field = (narrow ? Math.max(16,size.field) : size.field)*unit;
    const cell = (narrow ? Math.max(8,size.cell) : size.cell)*unit;
    for (const el of all('[data-kumo-control]')) {
      check('DN02 · Tinggi '+el.dataset.kumoControl,box(el).height,target);
      if (el.dataset.kumoControl==='menu') {
        check('DN02 · Lebar menu',box(el).width,target);
        const icon = el.querySelector('svg');
        if (icon) for (const dim of ['width','height'])
          check('DN03 · Ikon menu '+dim,box(icon)[dim],(touch ? 20 : size.icon)*unit);
      }
    }
    for (const el of all('[data-kumo-zone="records"] :is(td,th)'))
      for (const side of ['paddingTop','paddingBottom']) check('DN04 · Sel '+side,parseFloat(css(el)[side]),cell);
    for (const el of all('[data-kumo-zone="fields"]')) check('DN05 · Jarak field',parseFloat(css(el).rowGap),field);
    const maxWidth = (el,px,name) => {
      if (box(el).width>px*unit+1) issues.add('LC01 · '+name+' melebihi '+px*unit+' px');
    };
    maxWidth(frame,1152,'Halaman');
    for (const zone of ['fields','preferences'])
      for (const el of all('[data-kumo-zone="'+zone+'"]')) maxWidth(el,compositions[zone==='fields'?'task-form':'settings'].cap,zone);
    for (const el of all('[data-kumo-layout]')) {
      const layout = el.dataset.kumoLayout;
      if (!Object.hasOwn(grids,layout)) { issues.add('LC02 · Layout tidak dikenal'); continue; }
      const items = [...el.children].filter(visible);
      if (!items.length) continue;
      const count = Math.min(items.length,grids[layout].filter(([min])=>width>=min).at(-1)[1]);
      const actual = css(el).gridTemplateColumns.trim().split(/\s+/).length;
      if (css(el).display!=='grid' || actual!==count)
        issues.add('LC02 · '+layout+' membutuhkan '+count+' kolom');
      if (count===2 && ['split','analysis'].includes(layout) && items.length===2) {
        const content = el.clientWidth-parseFloat(css(el).paddingLeft)-parseFloat(css(el).paddingRight);
        check('LC03 · Lebar panel '+layout,box(items[1]).width,layout==='split'?Math.max(256*unit,content*.30):content*.34);
      }
      for (const side of ['rowGap','columnGap']) check('DN05 · Jarak '+layout+' '+side,parseFloat(css(el)[side]),gap);
    }
    const zones = all('[data-kumo-zone]');
    const order = template ? compositions[template].regions : ['header','toolbar','records','pagination'];
    if (template) {
      const present = new Set(zones.map(el=>el.dataset.kumoZone));
      const transient = all('[data-kumo-request]').length > 0;
      const required = {
        dashboard: present.has('metrics') || present.has('analysis') ? ['metrics','analysis'] : [],
        'resource-table': present.has('records') ? ['toolbar','pagination'] : ['toolbar'],
        requirements:['detail'], 'task-form':['fields','actions'], settings:['preferences']
      };
      for (const zone of ['header',...(transient ? [] : required[template])])
        if (!present.has(zone)) issues.add('LC05 · Area '+zone+' tidak ditemukan');
      const layout = compositions[template].layout;
      if (!transient && layout!=='stack' && (template!=='dashboard' || present.has('metrics')) &&
          !all('[data-kumo-layout="'+layout+'"]').length) issues.add('LC05 · Susunan '+layout+' tidak ditemukan');
    }
    const sequence = zones.filter(el=>order.includes(el.dataset.kumoZone));
    for (let i=1;i<sequence.length;i++) {
      const prev = sequence[i-1], next = sequence[i];
      if (order.indexOf(prev.dataset.kumoZone)>order.indexOf(next.dataset.kumoZone) ||
          (!prev.contains(next) && box(prev).top>box(next).top+1))
        issues.add('LC04 · Tinjau urutan '+prev.dataset.kumoZone+' dan '+next.dataset.kumoZone);
    }
    const header = zones.find(el=>el.dataset.kumoZone==='header');
    if (header) {
      const margin = parseFloat(css(header).marginBottom);
      if (margin>gap+1 || margin<12*unit-1) issues.add('DN05 · Jarak bawah header di luar rentang');
    }
    for (const el of all('[data-kumo-ui]')) {
      const role = el.dataset.kumoUi;
      if (!/^[a-z][a-z0-9-]{0,40}$/.test(role)) { issues.add('VC01 · Gunakan nama peran pendek dalam huruf kecil'); continue; }
      const style = css(el);
      const props = ['fontSize','fontWeight','fontFamily','lineHeight','borderRadius','borderWidth',
        'borderStyle','padding','gap','alignItems','justifyContent'];
      if (el.hasAttribute('data-kumo-control')) props.push('height');
      const state = el.matches(':disabled,[aria-disabled=true]')?'disabled':el.matches(':focus-within,:hover')?'active':'idle';
      const properties = Object.fromEntries(props.map(prop=>[prop,style[prop]]));
      const paint = Object.fromEntries(['color','backgroundColor','borderColor','boxShadow']
        .map(prop=>[prop,style[prop]]));
      roles.push({role,mode,band:narrow?'narrow':width<640?'medium':'wide',state,properties,paint});
    }
  }
  return {issues:[...issues],roles,frames:frames.length};
}

// Neither page is presumed correct. Mark both sides, including in candidate mode.
export function compareDesign(results) {
  const groups = new Map();
  for (const row of results) {
    row.compared = [];
    for (const {role,mode,band,state,properties,paint} of row.roles??[]) {
      const key = [row.width,row.theme,mode,band,role].join('/');
      if (!groups.has(key)) groups.set(key,[]);
      groups.get(key).push({row,role,state,properties,paint});
    }
    delete row.roles;
  }
  for (const group of groups.values()) {
    const pages = new Set(group.map(x=>x.row.id));
    const role = group[0].role;
    if (pages.size>1) for (const {row} of group) {
      if (!row.compared.includes(role)) row.compared.push(role);
    }
    function compare(items,field) {
      if (items.length<2) return;
      const diff = Object.keys(items[0][field]).filter(k=>items.some(x=>x[field][k]!==items[0][field][k]));
      if (!diff.length) return;
      const ids = [...new Set(items.map(x=>x.row.id))];
      const msg = (ids.length>1?'VC03':'VC02')+' · '+role+' berbeda pada '+ids.join(', ')+' · '+diff.join(', ');
      for (const {row} of items) if (!row.issues.includes(msg)) row.issues.push(msg);
    }
    compare(group,'properties');
    for (const items of Object.values(Object.groupBy(group,x=>x.state))) compare(items,'paint');
  }
}
