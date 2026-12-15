const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true});
try{
 const errors=[],network=[];
 for(let [width,height] of [[1366,845],[390,844],[320,704]]){
 const p=await b.newPage({viewport:{width,height},isMobile:width<740,hasTouch:width<740,deviceScaleFactor:1,offline:true});
 p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(/^http/.test(r.url()))network.push(r.url())});
 await p.goto(pathToFileURL(process.argv[2]||__dirname+'/../dist/index.html').href);await p.evaluate(()=>document.fonts.ready);
 const res=await p.evaluate(async()=>{
   const count={pages:0,choices:0,ok:0,fields:[],issues:[]};
   for(const q of earlierQuestions){
     let id=q.id;try{
       loadExam(id);
       if(q.paperChoice){count.choices++;if($$('.taskbox .judgement').length!==4)throw Error('missing options')}
       const source=JSON.stringify(S),a=solutionInfo(q);
       for(let i=0;i<a.labels.length;i++){
         answerVisit(i);count.pages++;
         if(!answerOpen()||!$('controls').querySelector('.key-box'))throw Error('missing key');
         if($$('.katex-error').length)throw Error('formula '+$$('.katex-error')[0]?.title);
         const pixels=g.getImageData(0,0,canvas.width,canvas.height).data;let weight=0;
         for(let k=0;k<pixels.length;k+=64)if(pixels[k+2]-pixels[k]>65||pixels[k+1]-pixels[k]>60)weight++;
         if(weight<18)throw Error('empty graph '+weight);
         validateProject(JSON.parse(JSON.stringify(pack())));
         let v=$$('aside .paper-grid .judgement >span, aside .key-box .formula,.taskbuttons,.toolbar').filter(el=>el.scrollWidth>el.clientWidth+4).map(el=>[el.innerText.slice(0,30),el.scrollWidth-el.clientWidth]);
         if(v.length)count.fields.push([id,v]);
         zoomAnswer(1.25);resetView();redraw()
       }
       leaveAnswer();if(JSON.stringify(S)!==source)throw Error('recovery');
       showSolution();if(!modal.querySelector('.key-box'))throw Error('no solution');modal.close();
       count.ok++;
     }catch(e){count.issues.push([id,e.message,e.stack.split('\n')[1]])}
   }return count
 });
 console.log('width',width,JSON.stringify({...res,fields:res.fields.slice(0,12)}));assert.deepEqual(res.issues,[]);assert.equal(res.choices,await p.evaluate('Object.keys(originalOptions).length'));
 assert.equal(res.ok,await p.evaluate('earlierQuestions.length'));assert.ok(res.pages>=76);
 await p.close()
 }
 assert.deepEqual(errors,[]);assert.deepEqual(network,[])
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
