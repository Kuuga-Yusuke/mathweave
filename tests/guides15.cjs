'use strict';
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
 const errors=[],network=[];
 try{
 for(const [width,height,en] of [[1366,820,false],[360,804,true]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:width<760,isMobile:width<760,offline:true});
  p.setDefaultTimeout(4000);p.on('pageerror',e=>errors.push(e.stack));p.on('request',req=>{if(req.url().startsWith('http'))network.push(req.url())});
  await p.goto(url);await p.evaluate(()=>document.fonts.ready);
  const ev=s=>p.evaluate(s),click=async a=>p.locator('[data-act="'+a+'"]:visible').first().click();
  const info=await p.evaluate(en=>{
   if(english!==en)switchLanguage();
   const errors=[],report={cards:0,records:0,perOption:0,highChoice:0,highWritten:0,multi:0,shared:0,defaultSteps:0,hidden:0,errors};
   const check=(cond,...details)=>{if(!cond)errors.push(details)};
   resetSearch('h');const main=filteredExams();
   report.defaultSteps=main.reduce((s,q)=>s+q.frames.length,0);
   for(const id of ['h26-1','h26-3','h18w-1','h19w-17','h21-18'])check(!main.some(q=>q.id===id),id,'focus');
   for(const id of ['h19l-21','h26-19','h24-19','h25-19','h18l-22'])check(main.some(q=>q.id===id),id,'required');
   check(main.length===179,'expected main count',main.length);
   examFilter.full=true;
   const full=filteredExams();report.hidden=full.length-main.length;
   check(full.length===224,'full count',full.length);
   for(const tag of ['last','o','longConic','hard','optional','pol'])check(full.filter(q=>shelfTag(q,tag)).every(q=>main.includes(q)),tag,'missing');
   for(const q of questions){
    const rows=guideRows(q);
    if(q.paperChoice||isWritten(q))check(rows.length,q.id,'missing guide');
    if(!rows.length)continue;
    report.cards++;
    if(full.includes(q)){
     if(q.paperChoice)report.highChoice++;
     if(isWritten(q))report.highWritten++;
     if(Array.isArray(q.answer))report.multi++
    }
    if(q.paperChoice){
     const labels=rows.flatMap(r=>r.label.split('')).sort().join('');
     check(labels==='ABCDEFG'.slice(0,q.options.length),q.id,'option coverage',labels);
     report.perOption+=labels.length;
     if(rows.some(r=>r.label.length>1))report.shared++
    }
    if(isWritten(q)){
     for(let k=1;k<=q.frames.length;k++)check(rows.some(r=>r.start<=k&&r.end>=k),q.id,'step missing',k);
     for(const [j,x] of [...'①②③④'].entries())if(q.prompt.includes(x))check(rows.some(r=>r.label[0]===String(j+1)),q.id,'part missing',x);
    }
    loadExam(q.id);
    const progressBefore=JSON.stringify(progress[q.id]),initialStep=S.walkPos;
    check($$('.taskbox .idea-strip button').length===rows.length,q.id,'shortcut count');
    rows.forEach((r,i)=>{
     check(r.start>=1&&r.end>=r.start&&r.end<=q.frames.length,q.id,'bad range',r.range);
     check(r.zh?.length>12&&r.en?.length>15,q.id,'short or missing');
     showIdeas(i);report.records++;
     const body=modal.querySelector('.idea-body');
     check(!!body&&body.innerText&&!/undefined|NaN|\[object Object\]/.test(body.innerText),q.id,i,'display');
     check(!body.querySelector('.katex-error,[style*="color:#cc0000"]'),q.id,i,'formula');
     check(!en||!/[\u4e00-\u9fff]/.test(body.innerText),q.id,i,'translation',en?body.innerText.match(/.{0,12}[\u4e00-\u9fff].{0,10}/)?.[0]:'');
     check(!r.choice||body.querySelectorAll('.idea-options>div').length===r.label.length,q.id,i,'wrong options');
     check(body.querySelectorAll('.walk-list button').length===r.end-r.start+1,q.id,i,'wrong span');
     check(modal.querySelector('.dialog-foot .primary').dataset.act==='walk:'+r.start,q.id,i,'wrong jump');
     check(modal.scrollWidth-modal.clientWidth<=3,q.id,i,'wide',modal.scrollWidth-modal.clientWidth);
     check(progressBefore===JSON.stringify(progress[q.id])&&S.walkPos===initialStep,q.id,i,'mutated');
    });
    modal.close()
   }
   report.totalErrors=errors.length;report.errors=errors.slice(0,18);return report
  },en);
  console.log(width,JSON.stringify(info));assert.equal(info.totalErrors,0);
  await ev("resetSearch('h');showBank()");
  assert.equal(await ev("!!document.querySelector('#bank [data-act=\"exam:h26-1\"]')"),false);
  await click('scope');await click('exam:h26-1');
  await click('ideas:0');await p.locator('dialog .dialog-foot .primary').click();assert.equal(await ev('S.walkPos'),1);
  await ev("resetSearch('h');showBank()");await click('exam:h26-11');await click('ideas:3');
  await p.locator('dialog [data-act=language]').click();
  assert.equal(await ev("modal.querySelector('.idea-nav [aria-pressed=true]').dataset.act"),'ideas:3');
  await p.locator('dialog .dialog-foot .primary').click();assert.deepEqual(await ev('[S.exam,S.walkPos]'),['h26-11',8]);
  await ev("loadExam('h26-18')");await click('ideas:2');
  await p.locator('dialog .idea-work summary').click();await p.locator('dialog .idea-work [data-act="walk:10"]').click();
  assert.deepEqual(await ev('[S.exam,S.walkPos]'),['h26-18',10]);
  await ev("loadExam('h25-19')");await click('ideas:1');await p.locator('dialog .dialog-foot .primary').click();
  assert.equal(await ev('S.walkPos'),4);await click('walkNext');assert.equal(await ev('S.walkPos'),5);
  await ev("actions.flag();resetSearch('h');loadExam('h26-1');actions.flag();actions.review()");
  assert.equal(await ev("filteredExams().some(q=>q.id==='h26-1')"),true);
  await p.close()
 }
 assert.deepEqual(errors,[]);assert.deepEqual(network,[]);
 console.log('OK: option and part guides, direct jumps, focused and complete indexes, saved flags, both languages, offline')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
