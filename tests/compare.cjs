const {chromium}=require('playwright-core');
(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true});
try{
const p=await b.newPage({viewport:{width:1366,height:768}});
p.on('pageerror',e=>console.error('pageerror',e.stack));p.on('console',m=>{if(m.type()==='error')console.log(m.text())});
await p.goto(require('url').pathToFileURL(process.argv[2]||__dirname+'/../dist/index.html').href);
let result=await p.evaluate(async()=>{
  let fails=[], count=0,maths=0,results={};
  function test(actual,expected,tol=1e-6){maths++;if(!finite(actual)||abs(actual-expected)>tol)fails.push({id:S.exam||S.type,actual,expected})}
  for(const q of earlierQuestions){
    try{
      loadExam(q.id);
      if(S.type==='double'){test(cache.model.intVal,q.answer,1e-5);results[q.id]=[q.answer,cache.model.intVal]}
      if(S.type==='area'&&!['g24-1','g23-19（1）'].includes(q.id)){test(integrate(compiled.f,S.lo,S.hi),q.answer)}
      if(S.exam==='h24-7')test(cache.features.length,6);
      if(S.exam==='h24-12'){test(Math.hypot(2*S.c,conic().xy[0].y),13)}
      for(let i=0;i<comparisons[q.id].length;i++){
        actions.trial(i);count++;let s=$('controls').innerText;
        if($$('aside .katex-error,aside .katex [style*="color:#cc0000"]').length)fails.push([S.exam,'katex']);
        if(!s.includes(comparisons[q.id][i][2]))fails.push([S.exam,i,'notes']);
        if(S.exam==='h24-16（2）'){let pt=conic().xy.find(p=>p.x<2.99);test(abs(pt.y+pt.x/2-3)*1.5,9)}
        if(S.exam==='h24-13'&&i===2)test(cache.features.filter(p=>abs(p.x+.5)<1e-5).length,1);
        if(S.exam==='h23-15')test(cache.features.length,i===2?4:3);
        if(S.exam==='h23-6'){test(conic().xy.length,1)}
        if(S.exam==='h25-19（1）')test(cache.features.at(-1).y,q.answer);
        if(S.exam==='g22-16'&&i===1){let inv=eliminate(matrix(S.ma)).inv;test(inv.reduce((s,r,i)=>s+r[i],0),q.answer)}
        if(S.exam==='g25-13'&&i===1)test(dot3(numbers(S.va),numbers(S.vb)),1);
        if(S.exam==='g22-15')test(cache.model.intVal,q.answer);
        const reopened=validateProject(JSON.parse(JSON.stringify(pack())));
        if(reopened.exam!==q.id)fails.push([q.id,'open'])
      }
    }catch(e){fails.push([q.id,e.stack])}
  }
  exitExam();openModule('plot',0);
  for(let raw of ['sin(x)','2cos(2x+0.5)','3sin(x)-2','a sin(2x)+3','\\sin\\left(\\frac{\\pi}{2}x\\right)']){
    saveCurve('curves.0.raw',raw);prepPlot();
    let v=compiled.curves[0].fn(2.435);changeTool('adjust');test(compiled.curves[0].fn(2.435),v);
    if(!handles.length)fails.push([raw,'handles']);changeTool('pan')
  }
  for(let [f,l,r,n] of [[x=>1/x,-2,2,0],[Math.tan,-5,5,3],[x=>(x-1.2)**2,-3,7,1],[x=>Math.cos(2*x)-1,0,TAU,3],[x=>x*x+1,-3,3,0],[x=>x===0?NaN:x,-2,2,0],[x=>Math.exp(x)-2*x,-4,4,0]])test(roots(f,l,r).length,n);
  test(integrate(Math.sin,0,PI),2);test(integrate(x=>x*x,2,0),-8/3);
  test(slope(x=>x*x,1.235),2.47);test(+Number.isNaN(slope(Math.abs,0)),1);
  openModule('signal',0);test(cache.data.evaluate(1).im,-2);test(cache.data.evaluate(3).im,-1);test(cache.data.evaluate(-1).im,2);
  for(let j of [6,7,8,9,10]){openModule('signal',j);const s=new Complex(S.sigma,0),z=compile(S.transform,'s',true).evalAt({s});let ft=cache.data.evaluate(0);test(ft.re,z.re,.025)}
  openModule('space',6);test(cache.model.intVal,8*PI);
  for(let i=0;i<4;i++){openModule('geo',i*3+1);test(conic().xy.length,1)}
  return {count,maths,fails,results}
});
console.log(JSON.stringify(result));
if(result.fails.length||result.count<110)process.exitCode=1;
}finally{await b.close()}
})()
