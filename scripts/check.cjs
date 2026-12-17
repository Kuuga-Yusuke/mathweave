'use strict';
// Keep the same four suites runnable from a checkout on Windows, macOS or Linux.
const path=require('node:path');
const fs=require('node:fs');
const {spawnSync}=require('node:child_process');
const assert=require('node:assert/strict');
const cwd=path.resolve(__dirname,'..');
const suites={
 build: ['distribution16','cardflow','cardtest','cardenglish','delivery'],
 math: ['verify','compare','advanced','models','precision','answers','integrals','special15','contour15','exact17','placement17','reference17','board18','construction19','geometry191','anchors192','limits193','rulers194'],
 interaction: ['interact','device','responsive','gesture','motiontest','readouts','assistance','pointers','bounds','controls15','recent15','geometry16','plane17','lift17','drawing18','gestures19','interactions191','interactions192','custom193','interaction194','graphs195'],
 lessons: ['study','bilingual','i18nsweep','walktest','playback','guides15','lhopital192','checkmark']
};
const all=Object.values(suites).flat();
assert.deepEqual(all.map(s=>s+'.cjs').sort(),fs.readdirSync(path.join(cwd,'tests')).filter(f=>f.endsWith('.cjs')).sort(),'Assign each test to exactly one suite.');
function run(file){
 console.log('\n>> '+file);
 const result=spawnSync(process.execPath,[file],{cwd,stdio:'inherit',timeout:600_000});
 if(result.error)throw result.error;
 if(result.status!==0){
  if(file==='tests/bounds.cjs'&&fs.existsSync(path.join(cwd,'tests/bissues.json')))
   console.error(fs.readFileSync(path.join(cwd,'tests/bissues.json'),'utf8').slice(0,2000));
  process.exit(result.status||1)
 }
}
const selected=process.argv[2]||'all';
assert(selected==='all'||Object.hasOwn(suites,selected),'Use build, math, interaction, lessons or all');
run('bundle.cjs');
run('makeSheet.cjs');
const list=selected==='all'?all:suites[selected];
for(const name of list)run('tests/'+name+'.cjs');
console.log('\nPassed '+list.length+' checks ('+selected+').');
