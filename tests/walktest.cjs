'use strict';
const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
 const errors=[],external=[];
 const url=pathToFileURL(process.argv[2]||__dirname+'/../dist/index.html').href;
 for(const [width,height,lang] of [[1366,820,'zh'],[390,844,'en']]){
 const p=await browser.newPage({viewport:{width,height},offline:true,isMobile:width<740,hasTouch:width<740});
 p.on('pageerror',e=>(console.log('pageerror',e.message,e.stack),errors.push(e.message||e.stack)));p.on('request',r=>{if(/^http/.test(r.url()))external.push(r.url())});
 await p.goto(url);await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(()=>addEventListener("error",ev=>console.log("err",ev.message,ev.filename,ev.lineno,S?.exam)));p.on("console",x=>{if(x.text().startsWith("err"))console.log(x.text())});const stats=await p.evaluate(lang=>{
   const count={steps:0,books:[],unique:0,ids:0,experiments:0,dup:[],bad:[],overflow:[],warnings:[],labErrors:[]};
   if(english!==(lang==='en'))switchLanguage();
   resetSearch('h');const main=filteredExams();examFilter.full=true;const cards=filteredExams();
   if(main.length>=cards.length||main.some(q=>!focusedQuestion(q)))count.bad.push(['focused list']);
   count.unique=cards.length;
   for(const tag of ['last','longConic','hard','pol']){
     const selected=cards.filter(q=>shelfTag(q,tag));
     if(selected.length!==(tag==='pol'?3:13)||selected.some(q=>!q.frames.some(s=>s.ink.includes('special live '))))count.bad.push(['coverage',tag]);
   }
   if(cards.reduce((s,q)=>s+q.frames.length,0)!==846)count.bad.push(['step count']);
   const check=(ok,msg)=>{if(!ok)count.bad.push([S.exam,S.walkPos,msg])};
   check(new Set(cards.map(q=>q.id)).size===224,'distinct count');
   const lookup=new Map();
   for(const q of cards)for(const [k,n] of refNums(q)){
     const label=k+'/'+n;check(!lookup.has(label),'duplicate '+label);lookup.set(label,q.id)
   }
   for(let k of bookCodes){
     const entries=buildIndex(k),selected=entries.filter(x=>x.q);
     count.books.push([k,selected.length]);count.ids+=selected.length;
     check(entries.every(({n,q})=>Boolean(q)!==omittedSolids[k].includes(n)),k+' omission');
     check(selected.some(({q})=>q.tags.has('last')),k+' last');
     check(selected.some(({q})=>q.tags.has('longConic')),k+' conic');
     if(bookLimit(k)===23)check(entries[21].q?.tags.has('pol'),k+' elective');
     resetSearch('h');examFilter.full=true;examFilter.paper='h'+k;
     check(JSON.stringify(filteredExams().map(q=>q.id))===JSON.stringify(selected.map(e=>e.q.id)),k+' filtered list');
   }
   resetSearch('h');
   const mini=document.createElement('canvas');mini.width=231;mini.height=138;
   const ctx=mini.getContext('2d',{willReadFrequently:true});
   function hash(){
     ctx.drawImage(canvas,0,0,mini.width,mini.height);
     const a=new Uint32Array(ctx.getImageData(0,0,mini.width,mini.height).data.buffer);
     let h=0;for(const v of a)h=(Math.imul(h,31)+v)>>>0;return h
   }
   for(let q of questions){
     if(!q.frames){count.warnings.push('missing '+q.id);continue}
     try{
       loadExam(q.id);walkAdvance(0);let last;
       for(let i=0;i<=q.frames.length;i++){
         walkAdvance(i);walkBirth=0;redraw();
         check(walkOpen()&&S.walkPos===i&&$('walkIndex').textContent===i+'/'+q.frames.length,'position');
         check(!document.querySelector('#controls .katex-error, #walkNote .katex-error'),'formula');
         const layer=storyLayers(q,i);
         if(i)count.steps++;
         if(i&&q.frames[i-1].ink.trim()==='')count.bad.push([q.id,i,'no drawing']);
         const h=hash();if(h===last)count.dup.push([q.id,i]);last=h;
         if(['controls','walkDock'].some(k=>$(k).scrollWidth>$(k).clientWidth+5))count.overflow.push([q.id,i]);
         if(i===0||i===q.frames.length)check(validateProject(JSON.parse(JSON.stringify(pack()))).walkPos===i,'project');
         if(i>0&&labFor(q)){
            count.experiments++;const lab=labFor(q);
            for(const r of [lab.min,lab.value,lab.max]){
              try{setLabValue(r);redraw();if(/NaN|undefined|Infinity/.test($('labResult').textContent))throw Error('nonfinite')}
              catch(e){count.labErrors.push([q.id,i,r,e.message])}
            }
         }
       }
       walkAdvance(q.frames.length-1);check(!storyEnd(),'prev');
       showSolution();check($$('.walk-row',modal).length===q.frames.length,'outline');modal.close();
       walkExit();check(q.data?S.walkPos===0:!walkOpen(),'exit');
     }catch(e){count.bad.push([q.id,S.walkPos,e.message,e.stack?.slice(0,175)])}
   }
   return count
 },lang);
 console.log(lang,JSON.stringify(stats));assert.equal(stats.ids,246);assert.deepEqual(stats.bad,[]);assert.deepEqual(stats.labErrors,[]);assert.deepEqual(stats.warnings,[]);assert.deepEqual(stats.dup,[]);assert.deepEqual(stats.overflow,[]);
 await p.close();
 }
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
