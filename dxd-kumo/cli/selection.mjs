import { readFileSync } from 'node:fs';
const load = name => JSON.parse(readFileSync(new URL('../'+name,import.meta.url),'utf8'));
export const patterns = load('patterns.json');
export const components = load('components.json');
export function suggest(args) {
  const json = args.includes('--json');
  const clean = x=>x.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const query = clean(args.filter(a=>a!=='--json').join(' '));
  if (!query) throw Error('Gunakan kumo suggest "aksi per baris" [--json]');
  const words = new Set(query.split(' '));
  const options = [...patterns, ...components.filter(c=>!patterns.some(p=>p.name===c.name))
    .map(c=>({...c,import:"import { "+c.name+" } from '"+c.from+"';"}))];
  const ranked = options.map(item=>{
    const names = [item.name,item.from.split('/').at(-1),...(item.terms??[])].map(clean);
    const text = new Set(clean(item.useFor+' '+names.join(' ')).split(' '));
    const phrase = names.filter(n=>(' '+query+' ').includes(' '+n+' '));
    const score = (names.includes(query)?100:0) + Math.max(0,...phrase.map(p=>p.length*3)) +
      [...words].filter(w=>w.length>2 && text.has(w)).length*2;
    return {item,score};
  }).filter(row=>row.score).sort((a,b)=>b.score-a.score).slice(0,3).map(({item:{exports,terms,...item}})=>item);
  if (json) console.log(JSON.stringify(ranked,null,2));
  else for (const item of ranked) console.log([item.name+' · '+item.useFor,item.import,item.alternative,item.sample||item.doc].filter(Boolean).join('\n')+'\n');
  if (!ranked.length) {
    if (!json) console.log('Tidak ada kecocokan. Cek components.json atau patterns.json.');
    process.exitCode = 1;
  }
}
