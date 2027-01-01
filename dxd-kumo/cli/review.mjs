import { parseArgs } from 'node:util';
import { existsSync } from 'node:fs';
import { audit } from './audit.mjs';
import { runVisual } from '../visual/run.mjs';

export async function review(args) {
  const {values,positionals} = parseArgs({args,allowPositionals:true,options:{
    json:{type:'boolean'},candidate:{type:'boolean'}
  }});
  const source = audit(positionals,false,true);
  if (!values.json) {
    console.log(source.checked+' file · '+source.findings.length+' temuan · '+source.advice.length+' saran');
    for (const f of [...source.errors,...source.findings,...source.advice]) console.log(f.file,f.line??'',f.code??'',f.message);
  }
  try {
    if (!existsSync('kumo.visual.mjs')) throw Error('Siapkan kumo.visual.mjs sesuai VISUAL.md di root aplikasi.');
    const result = await runVisual({source,candidate:!!values.candidate,json:!!values.json});
    if (values.json) console.log(JSON.stringify(result,null,2));
    else {
      console.log('Review · '+result.status+' · '+result.withComparison+'/'+result.views+' tampilan dengan pembanding');
      for (const group of result.groups) console.log(group.code,group.cases.length+' tampilan',group.fix);
    }
    if (source.errors.length || !source.checked) process.exitCode=2;
    else if (result.status==='fail') process.exitCode=1;
  } catch (error) {
    if (values.json) console.log(JSON.stringify({status:'incomplete',source,error:error.message}));
    else console.error('Review belum lengkap · '+error.message);
    process.exitCode=2;
  }
}
