const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),assert=require('assert/strict'),path=require('path');
(async()=>{let b=await chromium.launch({channel:'chrome',headless:true}),errors=[];
try{
 let p=await b.newPage({viewport:{width:1420,height:907},offline:true});p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
 await p.goto(pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href);
 await p.evaluate('document.fonts.ready');
 let result=await p.evaluate(()=>{
 const failures=[],notes={},totals={count:0};let check=(label,v)=>{totals.count++;if(!v)failures.push(label)},near=(label,a,b,tol=2e-6)=>{check(label+' '+a+' expected '+b,Math.abs(a-b)<tol*(1+Math.abs(b)))};
 const project=()=>{const s=validateProject(JSON.parse(JSON.stringify(pack())));check(S.type+' reopen',s.type===S.type&&s.mod===S.mod)};
 const run=(name,f)=>{try{f()}catch(e){failures.push(name+' '+e.stack.split('\n').slice(0,2).join(' '))}};
 run('Newton',()=>{
  for(let [raw,lo,hi,exact] of [['sin(x)',0,PI,2],['sin(x)',0,2*PI,0],['x^2-1',-2,2,4/3],['exp(x)',1,-1,Math.exp(-1)-Math.E],['1/x',1,3,Math.log(3)],['x^2',1,1,0],['sqrt(x)',0,0,0],['sqrt(1-x)',1,1,0],['ln(x)',.05,.05,0],['abs(x)',-1,1,1],['sqrt(x)',0,1,2/3],['sin(x^2)',0,1,.3102683017233811],['1/(1+x^2)',-1,1,PI/2]]){
   openModule('calc',13);Object.assign(S,{lo,hi,raw,travel:37,offset:1.5,bandWidth:0.1});delete S.tune;render();let v=newtonValues();check(raw+' valid',v.valid);near(raw+' integral',v.value,exact,3e-5);near(raw+' FTC',v.A(hi)-v.A(lo),exact,.00004);near(raw+' partial',v.partial,v.A(v.t)-v.A(lo),.00004);
   if(hi!==lo){near(raw+' slope',(v.A(v.t+.00001)-v.A(v.t-.00001))/.00002,v.ft,.00002);near(raw+' mean',v.mean,v.ft,.01)}
   S.offset=-2;S.travel=100;let w=newtonValues();near(raw+' vertical',w.A(w.t)-v.A(w.t),-3.5);near(raw+' end',w.partial,exact,.00004);
   project()
  }
  for(let raw of ['1/x','sqrt(x)','1/(x-0.2)^2']){openModule('calc',13);Object.assign(S,{lo:-1,hi:1,raw});delete S.tune;render();check(raw+' singularity',!newtonValues().valid)}
 });
 run('regions',()=>{
  let targets={wedge:1,quarter:PI,lens:2,disk:8*PI,square:32/3,tri:9,unit:PI,cap:Math.SQRT2+Math.asinh(1)-2,petal:PI/12,ring:PI*Math.LN2/(8*Math.sqrt(3))};
  for(let [k,z]of Object.entries(regionDefs)){
   let orders=['x','y','r'].filter(m=>z[m]);openModule('space',wedgeExample);S.raw=z.raw;delete S.tune;useRegion(z[orders[0]],orders[0]);
   for(let m of [...orders,orders[0]]){
    requestOrder(m);check('order '+k+m,zoneMode()===m&&!modal.open);if(modal.open)modal.close();const mesh=getSpaceMesh();near('region '+k+m,mesh.intVal,targets[k],.00003);check('integrand retained '+k+m,S.raw===z.raw);check('valid '+k+m,!mesh.invalid);check('slice '+k+m,finite(readSlice(53)?.value));project()
   }
   if(k==='cap'){let s=JSON.stringify(S);requestOrder('x');check('must split',modal.open&&S.swap&&!S.polar&&JSON.stringify(S)===s);modal.close()}
  }
  openModule('space',wedgeExample);S.raw='1';delete S.tune;useRegion([1,3,'1','4'],'x');requestOrder('y');near('rectangle swap',getSpaceMesh().intVal,6);check('y range',S.x1===1&&S.x2===4);
  S.high='sqrt(y)+4';delete S.tunehigh;render();let source=JSON.stringify(S);requestOrder('x');check('unsupported change guarded',modal.open&&JSON.stringify(S)===source);modal.close();
 });
 run('fields',()=>{
  const vals={wire:2*PI,circle:2*PI,curl:PI,wind:0,parabola:4/3-2*Math.sin(1),coil:Math.hypot(2*PI,2),sheet:PI*Math.sqrt(1.5),flux:PI,saddle:0,tent:1.5*Math.sqrt(1.5)};
  for(let [k,v]of Object.entries(vals)){
   actions.fieldCase(k);let d=fieldData();notes[k]=+d.total.toFixed(7);near(k,d.total,v,1e-5);check(k+' validity',!d.bad);project();const vector=vectorStudy();
   let pos=S.cut;flipOrientation();near(k+' reverse',fieldData().total,vector?-v:v,.00002);flipOrientation();near(k+' position',pos,S.cut);
   actions.switchMeasure();check(k+' toggle',vectorStudy()!==vector);let alternate=fieldData().total;if(k==='sheet'||k==='circle')near(k+' flux/work',alternate,PI);if(k==='coil')near(k+' gravity',alternate,-2);check(k+' finite alternate',finite(alternate));project();
   flipOrientation();near(k+' alt reverse',fieldData().total,vector?alternate:-alternate,.00002)
  }
 });
 run('geometry',()=>{
   for(let i of [0,1,3,6,9,'h26-11','h24-16（2）']){
    if(typeof i==='string')loadExam(i);else openModule('geo',i);
    const line=()=>[S.m,S.c,S.vertical,S.a,S.b].join(':');let before=line();actions.geoVisibility();check('line hidden '+i,S.showLine===false&&!handles.some(h=>/geoLine|geoTangent|geoControl/.test(h.key))&&!document.querySelector('[data-range="m"]'));project();actions.geoVisibility();check('same line '+i,S.showLine&&before===line());if(S.exam)exitExam()
   }
 });
 return {failures,notes,totals}
 });
 console.log(JSON.stringify(result));assert.deepEqual(result.failures,[]);assert.deepEqual(errors,[]);
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
