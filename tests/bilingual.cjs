const {chromium}=require('playwright-core'),assert=require('assert/strict'),{pathToFileURL}=require('url'),path=require('path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true}),issues=[],net=[];
 try{
 for(const width of [1366,390,320]){
 const ctx=await b.newContext({viewport:{width,height:852},offline:true,hasTouch:width<760,isMobile:width<760}),p=await ctx.newPage();
 ctx.on('request',r=>{if(/^https?:/.test(r.url()))net.push(r.url())});p.on('pageerror',e=>issues.push(e.stack));p.setDefaultTimeout(4200);
 const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
 const ev=s=>p.evaluate(s),loc=s=>p.locator(s).first(),click=async s=>loc(s).click(),act=async s=>click('[data-act="'+s+'"]'),toggle=()=>click('header .lang-switch'),flip=()=>click('dialog .lang-switch'),close=()=>click('dialog [data-act=close]');
 await p.goto(url);await ev('document.fonts.ready');
 await ev('openModule("plot",0);inputNumber("p.a",3.3);S.view={x:0.4,y:1.4,z:1.6};render()');let graph=await ev('JSON.stringify(S)');
 await toggle();assert.equal(await ev('english'),true);assert.equal(await ev('JSON.stringify(S)'),graph);assert.equal(await ev('document.documentElement.lang'),'en');
 await p.reload();assert.equal(await ev('english'),true);assert.equal(await ev('JSON.stringify(S)'),graph);
 await act('new');let raw=String.raw`\frac{3}{4}\sin(2x)+\sqrt{2}`;
 await loc('#formula-entry').fill(raw);await ev('$("formula-entry").setSelectionRange(6,10)');await flip();
 assert.equal(await loc('#formula-entry').inputValue(),raw);assert.deepEqual(await ev('[$("formula-entry").selectionStart,$("formula-entry").selectionEnd]'),[6,10]);await flip();await act('commit');assert.ok(await ev('S.curves.at(-1).raw.includes("sqrt")'));
 const popupTest=async(expr,values,check)=>{
   await ev(expr);
   for(const [id,v] of Object.entries(values))await ev('$("'+id+'").value='+JSON.stringify(v)+';$("'+id+'").oninput?.()');
   const msg=check?await ev(check):null;
   for(let i=0;i<2;i++){
    await flip();
    for(const [id,v] of Object.entries(values))assert.equal(await loc('#'+id).inputValue(),v);
    if(check)assert.deepEqual(await ev(check),msg);
    if(await ev('english'))assert.doesNotMatch((await loc('dialog').innerText()).replace('中文',''),/[一-龥]/)
   }
   await close()
 };
 await popupTest('integralMap()', {mapSlider:'1.8'},'$("mapA").innerText');
 await popupTest('actions.selectCurve(0);rangeDialog("a")',{r0:'-9.4',r1:'7.5',r2:'.15'});
 await popupTest('actions.tangentAt(0)',{pointX:'3/7'});
 await popupTest('actions.table(0)',{ts:'-1/2',th:'0.1'},'$("tv").innerText');
 await popupTest('actions.inputPolar()',{polR:'7.5',polT:'pi/6'});
 await popupTest('actions.polarView()', {});
 await popupTest('addTangent(0,0.25);lineDialog(0)',{lx:'0.91'});
 await popupTest('openModule("space",wedgeExample);regionDialog("y")',{},'modal.querySelector(".order-menu .active").dataset.act');
 await ev('openModule("space",wedgeExample);S.yaw=1.2;S.pitch=.195;S.cut=21.5;redraw()');const camera=await ev('JSON.stringify(S)');await toggle();assert.equal(await ev('JSON.stringify(S)'),camera);
 await act('exams');await click('[data-act="filter:g"]');await loc('#paper').selectOption('g25');await loc('#topic').selectOption('曲线积分');await flip();
 assert.deepEqual(await ev('[$("paper").value,$("topic").value,$("topic").selectedOptions[0].textContent,$$(".bankitem").length]'),['g25','曲线积分','Line integral',1]);await act('exam:g25-14');
 await act('answer');await loc('#attempt').fill('4/3-2*sin(1)');await flip();assert.equal(await loc('#attempt').inputValue(),'4/3-2*sin(1)');await act('grade');
 assert.equal(await ev('progress[S.exam].correct'),true);await flip();assert.equal(await ev('progress[S.exam].attempts'),1);assert.ok((await loc('#feedback').innerText()).includes('Correct'));await close();
 await ev('loadExam("h26-13")');await act('answer');
 await loc('#attempt').fill('3pi/2');await loc('#attempt2').fill('0');await act('checkPair');
 assert.equal(await ev('progress[S.exam].correct'),false);await flip();
 assert.deepEqual(await ev('[$("attempt").value,$("attempt2").value,progress[S.exam].attempts]'),['3pi/2','0',1]);
 await loc('#attempt2').fill('1');await act('checkPair');await flip();
 assert.deepEqual(await ev('[progress[S.exam].correct,progress[S.exam].attempts]'),[true,2]);await close();
 await ev('loadExam("h26-11")');await act('answer');await act('selectAnswer:1');await flip();assert.equal(await ev('$$(".multi .active",modal).length'),1);await act('selectAnswer:2');await act('selectAnswer:3');await act('grade');
 let rec=await ev('JSON.stringify(progress[S.exam])');assert.ok(JSON.parse(rec).correct);await flip();assert.equal(await ev('JSON.stringify(progress[S.exam])'),rec);assert.equal(await ev('$$(".multi .active",modal).length'),3);await close();
 await act('reason');await act('why:1');rec=await ev('JSON.stringify(progress[S.exam])');await flip();assert.equal(await ev('JSON.stringify(progress[S.exam])'),rec);assert.equal(await ev('$$(".whychoices .incorrect").length'),1);await close();
 await ev('answerVisit(1);zoomAnswer(1.35);S.figureView.x=18;redraw()');let fig=await ev('JSON.stringify(S)');await toggle();assert.equal(await ev('JSON.stringify(S)'),fig);assert.equal(await ev('answerOpen()'),true);
 await act('solution');await flip();assert.ok((await loc('#modal').innerText()).includes('参考答案'));await close();await act('leaveFigure');await act('exitExam');assert.equal(await ev('JSON.stringify(S)'),camera);
 await act('examples');await act('gallery:calc');await flip();assert.equal(await ev('document.querySelector(".exlist .active").dataset.act'),'gallery:calc');
 await click('#gallery [data-act="formulaCards:2"]');await flip();assert.equal(await ev('document.querySelector(".cardnav .active").dataset.act'),'formulaCards:2');await close();
 await p.goto(url+'#en/card/72');await p.waitForFunction('english&&S.card===71');assert.ok(Math.abs(await ev('fieldData().total')-2*Math.PI)<1e-6);
 await ev('fieldWhy()');await flip();assert.ok((await loc('#modal').innerText()).includes('第二类曲线积分'));await close();
 await ev('openModule("calc",13);newtonProof()');await flip();assert.ok((await loc('#modal').innerText()).includes('fundamental theorem'));await close();
 await ev('openModule("plot",0);editFormula("new")');
 const missed=new Set;
 for(const v of ['x+','x+(','sin(x,x)','√','3 3x','%','\\int x','\\text{thing}','log(,2)','\\sqrt','|x+1','z+1','y=cos(x)','r=cos(2t)','\\frac{1}{}']){
   await loc('#formula-entry').fill(v);await ev('previewFormula()');let out=await loc('#preview').innerText();if(/[\u3400-\u9fff]/.test(out))missed.add(out)
 }
 console.log(width,'locale, view, input, exam progress, reasoning, routes, maths, untranslated errors',Array.from(missed));if(missed.size)issues.push(...missed);await ctx.close()
 }
 console.log('errors',issues,'network',net);assert.deepEqual(issues,[]);assert.deepEqual(net,[])
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
