const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true}),errors=[];
try{
 const p=await b.newPage({viewport:{width:1410,height:880},offline:true});
 p.on('pageerror',e=>{errors.push(e.stack);console.error(e.stack)});
 await p.goto(pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href);
 await p.evaluate('document.fonts.ready');
 const data=await p.evaluate(async()=>{
 const all=new Set,html=new Set,errors=[],langs=[],meta={},visible=new Set();
 const old=tr;
 let branch='header';
 const add=(s,key=branch)=>{s=String(s||'').trim();if(han.test(s)&&s!=='中文'&&s!=='切换到中文'){if(!all.has(s))meta[s]=key;all.add(s)}};
 tr=s=>{const t=old(s);if(english)add(t);return t};
 const text=g.fillText.bind(g);g.fillText=(s,...a)=>{if(english)add(s,'canvas');return text(s,...a)};
 const check=async(name=branch)=>{
   await Promise.resolve();
   for(const e of $$('.katex-error'))errors.push(name+' katex '+e.textContent);
   const walk=e=>{if(e.nodeType===3){if(han.test(e.data))add(e.data);return}if(e.nodeType!==1||['SCRIPT','STYLE','svg','TEXTAREA'].includes(e.tagName)||e.hasAttribute('data-no-i18n'))return;
    if(e.classList.contains('katex')){if(han.test(e.textContent))html.add(e.textContent);return}
    for(let c=e.firstChild;c;c=c.nextSibling)walk(c)
   };walk(document.body)
 };
 const close=()=>{if(modal.open)modal.close();modal.innerHTML='';closeMenu()};
 const dialog=async f=>{try{f();await check()}catch(e){errors.push(branch+':'+e.stack)}close()};
 switchLanguage();await check();
 await dialog(learningMap);await dialog(help);await dialog(integralMap);await dialog(greenLink);
 await dialog(()=>exportMenu(document.querySelector('.export-button')));
 for(const [m,es] of Object.entries(examples)){
  for(let [i,e] of es.entries()){
   branch=m+' '+i;
   try{
    openModule(m,i);await check();
    if(i===0){await dialog(()=>exampleLibrary(m));await dialog(()=>cardBrowser(Object.keys(examples).indexOf(m)))}
    await dialog(lesson);await dialog(()=>settingsMenu($('topright')));
    const keys=[...new Set($$('#controls [data-act^="edit:"]').map(e=>e.dataset.act.slice(5)))];
    for(let k of keys.slice(0,i===0?5:2))await dialog(()=>{editFormula(k);if(modal.open)for(let j=0;j<3;j++)renderKeys(j)});
    if(S.type==='plot'){
     for(let j=0;j<S.curves.length;j++){focusPlot(j,false,false);redraw();await check()}
     if(i===0){await dialog(()=>{editFormula('new');renderKeys(3)});await dialog(()=>plotModeMenu($('panel-title')));focusPlot(0,false,false);await dialog(()=>document.querySelector('[data-act^="range:"]')?.click());for(let act of ['analysis','more:0','tangentAt:0','table:0','curve:0','polarView'])await dialog(()=>document.querySelector('[data-act="'+act+'"]')?.click())}
     for(let k of ['adjust','tangent','line','point','pan']){changeTool(k,0);redraw();await check()}
    }
    if(['polar','param2'].includes(S.type)&&S.mod==='plot')await dialog(convertSteps);
    if(m==='signal'&&S.type!=='series'){
     for(let mode of ['phase','real','imag','mag']){S.mode=mode;render();flashMath('frequency');redraw();await check()}
    }
    if(m==='geo'){actions.geoVisibility();redraw();await check();actions.geoVisibility();redraw();await check()}
    if(inNewton()){await dialog(newtonProof);inputNumber('travel',100);redraw();await check()}
    if(S.type==='double'){await dialog(describeDouble);await dialog(()=>regionDialog());for(let k of ['x','y','r'])if(k!==zoneMode())await dialog(()=>requestOrder(k))}
    if(isFieldType()){flashMath('fieldPiece');redraw();await check();await dialog(fieldWhy);await dialog(fieldCaseMenu);flipOrientation();redraw();await check();actions.switchMeasure();redraw();await dialog(fieldWhy)}
    if(m==='kit'&&S.type==='coord')await dialog(actions.inputPolar)
   }catch(e){errors.push(branch+':'+e.stack);close()}
  }
 }
 for(let i=0;i<formulaCards.length;i++){
  branch='card '+i;try{openFormulaCard(i);await check()}catch(e){errors.push(branch+':'+e.stack);close()}
 }
 for(let level of ['h','g']){branch='bank';examFilter.level=level;await dialog(showBank)}
 for(let q of questions){
  branch=q.id;
  try{
   loadExam(q.id);await check();
   if(q.id==='g25-14'){actions.workDemo();await check();actions.flipOrientation();await check();actions.workBack();await check()}
   await dialog(()=>actions.hint());
   actions.answer();await check();
   if(q.manual){
     modal.querySelector('.self-details').open=true;
   }else if(q.blanks){
     $('attempt').value='0';$('attempt2').value='1';modal.querySelector('[data-act="checkPair"]').click();
   }else{
     if(!q.options)$('attempt').value='0';grade(Array.isArray(q.answer)?[0]:0);
   }
   await check();close();
   await dialog(showSolution);
   if(q.frames){
     for(let j=1;j<=q.frames.length;j++){walkAdvance(j);walkBirth=0;redraw();await check()}
     if(!q.data)walkExit();
   }
   if(q.data){exitExam();continue}
   openReason();await check();
   for(let j=0;j<3;j++){gradeReason(j);await check()}close();
   for(let i=0;i<comparisons[q.id].length;i++){actions.trial(i);await check()}
   for(let i=0;i<solutionInfo(q).labels.length;i++){answerVisit(i);await check()}
   leaveAnswer();await check();exitExam()
  }catch(e){errors.push(branch+':'+e.stack);close()}
 }
 return {missing:Array.from(all),missingMath:Array.from(html),meta,errors}
 });
 for(const [key,v]of Object.entries(data))fs.writeFileSync(__dirname+'/'+key+'.json',JSON.stringify(v));
 console.log('strings',data.missing.length,'math',data.missingMath.length,'errs',data.errors.length,data.errors.slice(0,2));
 for(const s of data.missing.slice(0,10))console.error('Missing translation',data.meta[s],JSON.stringify(s.slice(0,240)));
 for(const s of data.missingMath.slice(0,10))console.error('Untranslated math',JSON.stringify(s.slice(0,240)));
 if(data.errors.length||errors.length||data.missing.length||data.missingMath.length)process.exitCode=1
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
