
const {chromium}=require('playwright-core'),{pathToFileURL}=require('url');
const fs=require('fs');
(async()=>{
let b=await chromium.launch({channel:'chrome',headless:true});
try{
let p=await b.newPage({viewport:{width:1440,height:900}});
p.on('console',m=>{if(['warning','error'].includes(m.type()))console.log(m.text())});
p.on('pageerror',e=>{console.log('PAGE ERROR',e.stack);process.exitCode=1});
await p.goto(pathToFileURL(process.argv[2]||__dirname+'/../dist/index.html').href);await p.waitForTimeout(270);
let res=await p.evaluate(async()=>{
  let data={examples:[],exam:[],fail:[],errors:[],metrics:{},parser:[]};
  let text=id=>$(id)?.innerText?.replaceAll('\n',' ').slice(0,180);
  function audit(id){
    const katex=[...document.querySelectorAll('.katex-error')].map(el=>el.innerText+' '+el.title);
    if(katex.length)data.errors.push([id,katex]);
    for(let el of $$('aside .equation,.seg, .panel-head,header,.prompt,.taskbuttons,.toolbar'))if(el.scrollWidth-el.clientWidth>3)data.fail.push([id,'overflow',el.className,el.scrollWidth,el.clientWidth]);
    try{validateProject(JSON.parse(JSON.stringify(pack())).current?JSON.parse(JSON.stringify(pack())):null)}catch(e){data.fail.push([id,'serialize',e.stack])}
  }
  for(let [mod,items] of Object.entries(examples))for(let [idx,c] of items.entries()){
    try{
      let start=performance.now();openModule(mod,idx);let dt=performance.now()-start;
      data.metrics[mod]=(data.metrics[mod]||[]).concat([Math.round(dt)]);
      data.examples.push([mod,idx,c.type,c.name,text('readout')||text('kitcontent'),Math.round(dt)]);
      audit(mod+idx);
    }catch(e){data.fail.push([mod,idx,e.stack])}
  }
  for(let q of questions){
    try{
      loadExam(q.id);audit(q.id);let f=text('readout')||text('kitcontent');
      showSolution();audit(q.id+' sol');
      modal.close();actions.answer();
      if(q.manual){
        if(!$('examDraft')||!modal.querySelector('.self-details .key-box')||modal.querySelectorAll('.walk-row').length!==q.frames.length)throw Error('incomplete self-review');
        actions.self(1);
        if(!progress[q.id]?.self)throw Error('self-check was not recorded')
      }else if(q.blanks){
        for(const [i,[label,value]] of q.blanks.entries())$(i?'attempt2':'attempt').value=String(value);
        modal.querySelector('[data-act="checkPair"]').click();
        if(!progress[q.id]?.correct)throw Error('paired answers');
      }else{
        if(!q.options)$('attempt').value=String(q.answer);
        grade(q.answer);const feedback=text('feedback');
        if(!feedback?.startsWith('答对了')||!progress[q.id]?.correct)data.fail.push([q.id,'failed grading',feedback]);
      }
      modal.close();data.exam.push([q.id,q.title,f]);
    }catch(e){data.fail.push([q.id,e.stack])}
  }
  exitExam();
  for(let [s,expected] of [
    ['2x^2',8],['-x^2',-4],['x^-2',.25],['2^3^2',512],['(x+1)(x-1)',3],['2^-2^2',1/16],['3!',6],
    ['a sin(bx)',2*Math.sin(2)],['x(x-1)',2],['2pi',Math.PI*2],['sqrt(x^2+y^2)',Math.sqrt(13)],['|2-x|',0],
    ['\\sin^2 x+\\cos^2 x',1],['\\frac{1}{2}x^2',2],['\\frac{\\sqrt{1+x^2}}{2}',Math.sqrt(5)/2],
    ['\\sqrt[3]{-8}',-2],['\\left|x-3\\right|',1],['f(x)=\\ln\\left(x+1\\right)',Math.log(3)],['y=\\frac{1}{1+\\frac{1}{x}}',2/3],['\\log_{2}{x}',1],['\\sin 2x',Math.sin(4)],['\\sin x^2',Math.sin(4)],['x^2+2xy+y^2',25],['x^{\\frac12}',Math.sqrt(2)],['\\frac12\\pi',Math.PI/2],['if(x<1,0,x)',2],['\\sin\\left(\\frac{\\pi}{2}x\\right)',0],['sin^2(3x)',Math.sin(6)**2],
    ['\\sqrt{2}+1',Math.sqrt(2)+1],['\\frac1{x^2}',.25],['\\sqrt x',Math.sqrt(2)],['e^{-x}',Math.exp(-2)],
    ['x**2',4],['3. + 2',5],['log_2(x)',1],['\\cos^{2}{(x)}',Math.cos(2)**2],
    ['\\sin\\frac{x}{2}',Math.sin(1)],['\\sin{2x}',Math.sin(4)]
  ]){
    try{const m=compile(s,'xyab');let value=m.evalAt({x:2,y:3,a:2,b:1});let ok=Math.abs(value-expected)<1e-9;
       data.parser.push({s,ok,value,expected,tex:m.tex})}
    catch(e){data.parser.push({s,ok:false,error:e.message})}
  }
  return data;
});
fs.writeFileSync(__dirname+'/qa.json',JSON.stringify(res,null,2));
console.log('examples',res.examples.length,'exam',res.exam.length,'parser',res.parser.filter(m=>m.ok).length,'/',res.parser.length,'failures',JSON.stringify(res.fail.slice(0,10)),res.errors.slice(0,16));
console.log('formulas',res.parser.filter(m=>!m.ok),res.metrics);
if(res.fail.length||res.errors.length||res.parser.some(m=>!m.ok))process.exitCode=1;
console.log(res.exam.filter(it=>it[0].startsWith('g')||it[0].includes('15')||it[0].includes('19')).map(it=>it.join(' ')).join('\n'))
}finally{await b.close()}
})()
