'use strict';
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('url');
const assert=require('node:assert/strict');
const url=pathToFileURL(process.argv[2]||__dirname+'/../dist/index.html').href;
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 const p=await b.newPage({viewport:{width:1370,height:848}});
 p.setDefaultTimeout(5200);
 const errors=[],requests=[];p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
 const E=v=>p.evaluate(v),btn=k=>p.locator('[data-act="'+k+'"]').first(),click=k=>btn(k).click(),wait=(ms=84)=>p.waitForTimeout(ms);
 // Numeric edits are compiled by the next graph frame. A fixed delay can
 // expire before that frame on a busy machine, leaving the old function.
 const afterDraw=()=>p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true)))));
 const field=async(k,v)=>{let el=p.locator('[data-num="'+k+'"]').first();await el.fill(''+v);await el.press('Enter');await afterDraw()};
 const range=async(k,v)=>{const loc=p.locator('[data-range="'+k+'"]').first();await loc.fill(String(v));await afterDraw()};
 const enter=async(k,s)=>{
   await click(k);await p.locator('#formula-entry').fill(s);await wait(36);
   const err=await E("document.querySelector('#preview .danger')?.textContent");
   if(err)throw Error('Formula failed '+s+' '+err);
   await click('commit');await wait()
 };
 const check=async(expr,name)=>{assert.ok(await E(expr),name+' '+expr);console.log('PASS',name)};
 const canvasPoint=async(expr)=>E('(()=>{let a='+expr+';const b=canvas.getBoundingClientRect();return [b.left+(a.px??G.x(a.x)),b.top+(a.py??G.y(a.y))]})()');
 const dot=async(x,y)=>{await p.mouse.click(...await canvasPoint('{x:'+x+',y:'+y+'}'));await wait(360)};
 const move=async(expr,dx,dy)=>{
   const [x,y]=await canvasPoint(expr);await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+dx,y+dy,{steps:8});await p.mouse.up();await wait(115)
 };
 try{
   await p.goto(url);await wait(155);
   await click('eye:1');
   await dot(3,2);
   await check("S.selected===1&&compiled.curves[1].model.kind==='line'&&!!document.querySelector('[data-range=\"curves.1.tune.slope\"]')",'select orange line');
   await range('curves.1.tune.slope',-.5);await field('curves.1.tune.intercept','3/2');
   await check('compiled.curves[1].fn(2)===.5&&abs(compiled.curves[0].fn(2)-2*Math.sin(2))<1e-9','slope and intercept independent');
   await p.locator('.moves summary').first().click();await field('curves.1.tune.dx',2);await field('curves.1.tune.dy',1);
   await check('compiled.curves[1].fn(2)===2.5','xy shift');
   await click('selectCurve:0');await click('tool:adjust');await wait(160);
   await move("handles.find(m=>m.key==='phase')",44,0);
   await check('S.curves[0].tune.phase<-.4&&S.p.a===2&&S.p.b===1&&S.view.x===0','drag phase independently');
   await field('curves.0.tune.phase','π/2');await check("abs(compiled.curves[0].fn(0)-2)<1e-7",'precise phase');
   await click('tool:pan');await move('{x:0,y:2}',40,25);
   await check('S.view.x<0&&abs(S.curves[0].tune.phase-PI/2)<1e-10','pan over curve');
   await click('home');await click('lock:0');await enter('new','a x + b');
   await field('curves.2.local.a','3');await check('S.p.a===2&&compiled.curves[2].fn(1)===4&&compiled.curves[0].fn(0)===2','duplicated names independent');
   await click('separate:2');await field('p.a','4');
   await check('S.p.a===4&&compiled.curves[2].fn(1)===5&&compiled.curves[0].fn(0)===2','same-letter linking with locked reference');
   await click('lock:0');await click('selectCurve:0');await check('compiled.curves[0].fn(0)===4','unlock named reference');
   await enter('new','2\\log_{\\frac{1}{2}}\\left((x+2)^2\\right)');
   await check("abs(compiled.curves.at(-1).fn(0)+4)<1e-7",'nested logarithmic base and argument');
   await enter('edit:curves.3.raw','\\log_{2}(x-1)');
   await field('curves.3.tune.base',1);await check('S.curves[3].tune.base===2','reject log base 1');
   await field('curves.3.tune.base','.5');await check('compiled.curves[3].fn(3)===-1','decreasing logarithm');
   await enter('new','(x+1)^2+(y-2)^2=9');
   await check("S.type==='implicit'&&compiled.model.title==='圆'",'automatic circle');
   await field('tune.radius','4');await check('abs(compiled.field(-1,-2))<1e-9','radius slider');
   await field('tune.cx',1);await check('abs(compiled.field(1,-2))<1e-9','implicit center');
   await click('implicitParam');await wait(120);
   await check("S.type==='param2'&&abs(compiled.at(0).x-5)<1e-8&&abs(compiled.at(0).y-2)<1e-8",'circle to parametric');
   await enter('edit:X','\\begin{cases} x=4\\cos t \\\\ y=2\\sin t \\end{cases}');
   await click('angleAt:0.5');await wait();await check("abs(compiled.at(S.t).y-2)<1e-8&&getLocusCartesian().name==='椭圆'",'paste LaTeX cases');
   await click('coordSteps');await click('convertImplicit');await wait();
   await check("S.type==='implicit'&&abs(S.ecc-Math.sqrt(.75))<1e-7",'ellipse elimination');
   await field('ecc','3/5');await check("abs(get('tune.axisB')-3.2)<1e-7",'linked eccentricity');
   await click('plotTab:plot');await wait();
   await check('S.curves.length===4&&S.curves[3].tune.base===.5','restore Cartesian work');
   await enter('new','\\rho=4\\cos\\theta');
   await check("S.type==='polar'&&abs(compiled.at(0).r-4)<1e-9",'compact polar LaTeX');
   await click('angleAt:1');await wait();
   await check("abs(compiled.at(S.t).x-4)<1e-9&&$('livePoint').innerText.includes('反向')",'negative radius');
   await click('angleAt:0.5');await wait();
   await check("$('livePoint').innerText.includes('极点')",'pole angle not unique');
   await click('cycleGrid');await check("S.coordGrid==='both'",'dual grid');
   await move("({px:cache.inset.x+cache.inset.w/2,py:cache.inset.y+50})",60,0);
   await check("S.t>PI&&S.view.x===0",'scrub inset without pan');
   await enter('edit:raw','4\\rho\\cos\\theta-16\\rho\\sin\\theta+3=0');
   await check("compiled.model.kind==='polarLine'&&abs(compiled.at(PI/4).x-.25)<1e-6",'actual exam polar line');
   await enter('edit:raw','ρ²=4ρcosθ');
   await check("S.includePole&&abs(compiled.at(0).r-4)<1e-9",'retain pole');
   await enter('edit:raw','ρ²=4cos(2θ)');
   await check("S.mirror&&abs(compiled.at(0).r-2)<1e-9",'two roots');
   await click('coordinateExams');await check("filteredExams().length===3&&filteredExams().every(q=>q.subjects.includes('pol'))",'historical exam launcher');
   await click('exam:h20b-22（1）');await click('exam:h20b-22（2）');await field('p.a','17/5');
   await check("abs(compiled.at(S.t).x-2.5)<1e-6&&abs(compiled.at(S.t).y-1.5)<1e-6",'exam point on circle');
   await click('answer');await p.fill('#attempt','17/5');await click('grade');await check('progress[S.exam].correct','fraction grading');
   await click('close');await click('exitExam');
   await click('switch:geo');await click('geoShift');await wait(250);
   await move("handles.find(m=>m.key==='geoA')",-55,0);await check('S.a<4&&abs(S.ecc-ellipseE(S.a,S.b))<1e-7','drag semiaxis');
   await field('b',5);await field('ecc',.8);await check("abs(S.a-3)<1e-7&&S.b===5",'vertical major axis preserved');
   await click('lockGeo');await check("S.tool==='pan'&&S.geoLock",'lock geometry');
   await click('switch:calc');await enter('edit:raw','a sin(2x)');await p.locator('#inspector summary').first().click();await field('p.a',4);
   await check('abs(compiled.df(0)-8)<1e-7','dynamic derivative');
   await click('switch:space');await enter('edit:raw','a x^2+y^2');await p.locator('#inspector summary').first().click();await field('p.a',3);
   await check('abs(compiled.height(1,2)-7)<1e-7','dynamic surface');
   await click('switch:signal');await enter('edit:raw','a sin(2pi t)');await p.locator('#inspector summary').first().click();await field('p.a',3);
   await check('abs(compiled.f(.25)-3)<1e-6','dynamic signal');
   await wait(400);await p.reload();await wait(130);
   await check("S.mod==='signal'&&S.p.a===3&&abs(compiled.f(.25)-3)<1e-6",'reload dynamic model');
   assert.deepEqual(requests,[]);assert.deepEqual(errors,[]);console.log('OK local-only interaction checks')
 }catch(e){
   console.error(e.message);console.error('Page errors',errors.slice(-2));console.error(await E("JSON.stringify(S).slice(0,780)+' '+document.querySelector('#preview')?.innerText"));process.exitCode=1
 }finally{await b.close()}
})()
