'use strict';
const {chromium}=require('playwright-core');
const url=require('url').pathToFileURL(process.argv[2]||__dirname+'/../dist/index.html').href;
const assert=require('assert/strict');
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  const p=await b.newPage({viewport:{width:1376,height:846}});
  const errors=[],requests=[];p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
  try{
    await p.goto(url);
    const res=await p.evaluate(()=>{
      let fails=[],count=0,id='begin';const trace=[];
      function ok(v,...ctx){count++;if(!v&&fails.length<60)fails.push([id,...ctx])}
      function near(a,b,tol=2e-8){ok(!finite(a)&&!finite(b)||finite(a)&&finite(b)&&abs(a-b)<tol*(1+abs(b)),'expected',b,'actual',a)}
      function test(key,work){id=key;try{work()}catch(e){ok(false,e.message,e.stack.split('\n')[1])}}
      function sample(f,g){
        for(let x of [-3.1,-1.2,-.6,0,.25,1.2,2.53,3.5])near(f(x),g(x))
      }
      const list=[
        ['2x+3','line','slope',-1.5,x=>-1.5*x+3],['1-x/2','line','intercept',2,x=>2-x/2],
        ['(3x-2)/5','line','slope',-2,x=>-2*x-.4],['-x','line','slope',2,x=>2*x],['1.5','constant','intercept',4,x=>4],
        ['-3sin(2x-pi/3)+1','wave','phase',PI/2,x=>-3*Math.sin(2*x+PI/2)+1],
        ['\\frac{1}{2}\\cos\\left(3x+\\frac{\\pi}{3}\\right)-4','wave','freq',.7,x=>.5*Math.cos(.7*x+PI/3)-4],
        ['2sin(x)','wave','phase',-PI/2,x=>2*Math.sin(x-PI/2)],['sin(x)','wave','amp',-1,x=>-Math.sin(x)],
        ['a sin(bx+\\phi)+d','wave','phase',PI/3,x=>2*Math.sin(x+PI/3)+1],
        ['\\tan(2x+1)','wave','phase',-.3,x=>Math.tan(2*x-.3)],
        ['x^2-4x+3','poly','coef1',1.5,x=>x*x+1.5*x+3],['x^3-3x','poly','coef3',-2,x=>-2*x*x*x-3*x],
        ['2(x-1)^2+4','vertex','amp',-1,x=>-((x-1)**2)+4],
        ['x^4+2x^2-5','poly','coef4',-1,x=>-(x**4)+2*x*x-5],
        ['2*3^(2x-1)-5','exp','base',.5,x=>2*.5**(2*x-1)-5],
        ['e^{-x}','exp','rate',1.2,x=>Math.exp(1.2*x)],
        ['3exp(x/2)','exp','amp',-2,x=>-2*Math.exp(x/2)],
        ['\\log_{2}(x+1)','log','base',.5,x=>Math.log(x+1)/Math.log(.5)],
        ['2\\ln(3x-1)-1','log','rate',.75,x=>2*Math.log(.75*x-1)-1],
        ['log(x,3)','log','amp',-2,x=>-2*Math.log(x)/Math.log(3)],
        ['2/(x-1)+1','reciprocal','amp',-3,x=>-3/(x-1)+1],
        ['\\sqrt{x+2}','sqrt','inner',-1,x=>Math.sqrt(x-1)],
        ['|x-3|','abs','amp',-2,x=>-2*abs(x-3)],
        ['exp(-.5x)sin(3x)','general','rate1',-1,x=>Math.exp(-x)*Math.sin(3*x)],
        ['sin(2x)+cos(x)','general','phase1',PI/4,x=>Math.sin(2*x+PI/4)+Math.cos(x)],
        ['if(x<0,-x,x^2)','piece','gain',-2,x=>-2*(x<0?-x:x*x)],
        ['(x^2+1)/(x-1)','rational','gain',-1,x=>-(x*x+1)/(x-1)],
        ['x^(1/3)','power','amp',3,x=>3*Math.cbrt(x)]
      ];
      for(const [raw,kind,role,num,ref] of list)test(raw,()=>{
        S=curves([raw,'2x+1'],{a:2,b:1});render();const o=compiled.curves[0],m=o.model;
        trace.push([raw,m.kind,Object.keys(m.roles).join(',')]);
        ok(m.kind===kind,m.kind,kind);ok(m.roles[role],'missing '+role);
        let s=compile(raw,'x'+params);sample(o.fn,x=>s.evalAt({...S.p,x}));
        m.assign(role,num);redraw();sample(o.fn,ref);sample(compiled.curves[1].fn,x=>2*x+1);
        m.assign('dx',1.5);m.assign('dy',-2);redraw();sample(o.fn,x=>ref(x-1.5)-2);
        let g=compile(m.tex,'x'+params);sample(o.fn,x=>g.evalAt({...S.p,x}));
        let pack1=pack();S=validateProject(JSON.parse(JSON.stringify(pack1)));render();sample(compiled.curves[0].fn,x=>ref(x-1.5)-2);
        ok(!$$('.katex-error').length,'katex');actions.resetParams();sample(compiled.curves[0].fn,x=>s.evalAt({...S.p,x}))
      });
      // A translation changes the displayed formula, not the editable source.
      for(const [raw,expected,dx=1,dy=2] of [
        ['a(x-h)^2+k','x^2'],['(x+1)^2-2','(x+2)^2-3',-1,-1],
        ['2x+3','2x+3'],['x^2+2x+1','x^2+2'],['(x+1)^3-2','x^3'],
        ['sin(2x+2)-2','sin(2x)'],['cos(x+pi/2)-2','cos(x)',PI/2],
        ['2^(x+1)-2','2^x'],['ln(x+1)-2','ln(x)'],['abs(x+1)-2','abs(x)'],
        ['sqrt(x+1)-2','sqrt(x)'],['1/(x+1)-2','1/x'],['(x+1)/(x+1)-2','x/x']
      ])test('translation '+raw,()=>{
        S=curves([raw],{a:1,h:-1,k:-2});render();
        const o=compiled.curves[0],m=o.model,initial=m.tex;
        m.assign('dx',dx);m.assign('dy',dy);redraw();
        const want=compile(expected,'x').tex;
        ok(m.numTex===want,m.numTex,want);
        ok(document.querySelector('#eq0 annotation')?.textContent==='f(x)='+want,'expression card');
        const shown=compile(m.numTex,'x');
        sample(o.fn,x=>shown.evalAt({x}));
        ok(S.curves[0].raw===raw,'source');
        m.assign('dx',0);m.assign('dy',0);redraw();ok(m.tex===initial,'original formula')
      });
      test('translated domain boundaries',()=>{
        for(const raw of ['1/(x+1)','sqrt(x+1)','x+1,x<-1;(x+1)^2-2,x>=-1','(x+1)^2-2,x<-1;1/(x+1)-2,x>-1']){
          S=curves([raw]);render();
          const o=compiled.curves[0],m=o.model;
          m.assign('dx',PI/2);redraw();
          const copy=compile(m.numTex,'x');
          ok(m.numTex.includes('\\pi'),m.numTex);
          for(const x of [PI/2-1-1e-8,PI/2-1,PI/2-1+1e-8])near(copy.evalAt({x}),o.fn(x))
        }
      });
      for(let [raw,kind,a,b] of [
        ['x^2+y^2-9','circle',3],['(x-1)^2+(y+2)^2-4','circle',2],
        ['x^2+2x+y^2-8','circle',3],['x^2/16+y^2/9-1','ellipse',4,3],
        ['x^2/9-y^2/4-1','hyperbola',3,2],['y^2/9-x^2/4-1','hyperbola',3,2],
        ['x^2+xy+2y^2-8','ellipse'],['y^2-8x','parabola',2],['x^2+4y','parabola',1],
        ['(x-y)^2-4(x+y)','parabola'],['y-2x-4','line'],['x-2','line']
      ])test(raw,()=>{
        S=experiment('plot','implicit',{raw});render();let m=compiled.model,cc=m.conic;
        ok(cc?.type===kind,cc?.type);if(a)near(cc.a,a);if(b)near(cc.b,b);
        const [x,y]=conicToPair(cc).map(tree=>compileTree(tree,'t').evalAt);
        for(let t of [-1.2,0,.21,1.27,2.4])near(compiled.field(x({t}),y({t})),0,1e-6);
        if(kind==='circle'){changeControl('tune.radius',4);redraw();near(compiled.field(cc.h+4,cc.k),0)}
        if(['ellipse','hyperbola'].includes(kind)){
          const e=kind==='ellipse'?.7:1.5;changeControl('ecc',e);redraw();near(S.ecc,e);
          const adj=conicData(m.num);near(ellipseE(adj.a,adj.b,kind==='hyperbola'),e);
          changeControl('tune.axisA',2.5);redraw();near(S.ecc,ellipseE(2.5,m.val('axisB'),kind==='hyperbola'))
        }
      });
      for(let raw of ['4cos(2q)','2(1-cos(q))','q/4','4cos(q)','3sin(q)+2cos(q)','2/(cos(q)+sin(q))','2/(1+.6cos(q))','2/(1+cos(q))','2/(1+2sin(q))','2','-3'])test('polar '+raw,()=>{
        S=experiment('plot','polar',{raw});render();let m=compiled.model,rel=polarCartesian(m.num),f=rel?compileTree(rel.tree,'xy').evalAt:null;
        if(raw!=='q/4')ok(!!f,'relation missing');
        const [x,y]=polarPair(m.num).map(t=>compileTree(t,'t').evalAt);
        for(let t of [-1.75,-.61,0,.52,1,2.5,4,5.86]){
          const q=compiled.at(t);near(q.x,x({t}));near(q.y,y({t}));if(f)near(f(q),0,2e-6)
        }
        const pts=Array.from({length:19},(_,i)=>compiled.at(i*.3));
        actions.polarParam();ok(S.type==='param2',S.type);
        pts.forEach((p,i)=>{const q=compiled.at(i*.3);near(q.x,p.x);near(q.y,p.y)})
      });
      for(let [X,Y] of [['1+2t','4-3t'],['3','2t'],['2t+1','t^2-1'],['4cos(t)','2sin(t)'],['1+2cos(t)','-3+2sin(t)'],['cos(t)^2','sin(t)^2'],['cos(t)^4','sin(t)^4'],['t+1/t','t-1/t'],['cos(t)+sin(t)','sin(t)-cos(t)']])test([X,Y].join(','),()=>{
        S=experiment('plot','param2',{X,Y});render();
        let rel=getLocusCartesian(),f=compileTree(rel.tree,'xy').evalAt;
        for(let t of [-1.75,-.61,.52,1,2.5,4,5.86])near(f(compiled.at(t)),0)
      });
      for(const [raw,title] of [['(x-h)^2/a^2+(y-k)^2/b^2-1','ellipse'],['y^2/a^2-x^2/b^2-1','hyperbola'],['(x-h)^2+(y-k)^2-r^2','circle']])test(raw,()=>{
        S=experiment('plot','implicit',{raw});render();
        const m=compiled.model;ok(m.conic.type===title,m.conic.type);
        if(title==='circle'){
          changeControl('p.r',2);changeControl('p.h',1);changeControl('p.k',-2);redraw();
          near(compiled.field(3,-2),0);near(compiled.field(1,0),0);
        }else if(title==='ellipse'){
          changeControl('p.a',4);changeControl('ecc',.6);redraw();
          near(S.p.b,3.2);near(compiled.field(4,0),0);near(compiled.field(0,3.2),0);
          changeControl('p.k',2);redraw();near(compiled.field(0,5.2),0)
        }else{
          changeControl('p.a',3);changeControl('ecc',5/3);redraw();
          near(S.p.b,4);near(compiled.field(0,3),0)
        }
        S.showLetters=true;render();ok($('meq-raw').innerText.includes(title==='circle'?'r':'a'),'letter display');
      });
      for(const mode of ['plot','polar','param2','implicit'])test('templates '+mode,()=>{
        S=experiment('plot',mode);render();let k=mode==='plot'?'new':mode==='param2'?'X':'raw';
        for(let [title,value] of entryTemplates[mode]){
          editFormula(k);$('formula-entry').value=value;const o=previewFormula();ok(o&&!$$('.katex-error').length,title,value,$('preview').innerText);modal.close();
        }
      });
      test('calc',()=>{
        S=experiment('calc','diff',{raw:'a sin(2x)'});render();changeControl('p.a',3);changeControl('tune.phase',.3);redraw();near(compiled.df(.8),6*Math.cos(1.9));
        S=experiment('calc','area',{raw:'x^2'});render();changeControl('tune.coef2',3);redraw();near(simpson(compiled.f,0,1,80),1)
      });
      test('surfaces',()=>{
        S=experiment('space','surface',{raw:'2x^2-y^2'});render();changeControl('tune.surfxx',4);changeControl('tune.dx',1);changeControl('tune.dz',-2);redraw();near(compiled.height(3,2),10);
        S=experiment('space','double',{raw:'a x+y',x1:0,x2:1,low:'0',high:'b',polar:false});render();
        changeControl('p.a',2);changeControl('p.b',3);redraw();near(integral2(),7.5);
        S=experiment('space','param',{X:'a cos(u)',Y:'a sin(u)',Z:'b v'});render();changeControl('p.a',3);changeControl('p.b',2);redraw();near(compiled.point(0,2)[0],3);near(compiled.point(0,2)[2],4)
      });
      test('complex',()=>{
        S=experiment('complex','domain',{raw:'a z^2'});render();changeControl('p.a',2);changeControl('tune.dx',1);changeControl('tune.dy',-1);redraw();const z=compiled.z(2,2);near(z.re,-16);near(z.im,12)
      });
      test('signal',()=>{
        S=experiment('signal','fourier',{raw:'sin(2pi t)'});render();changeControl('tune.amp',2);redraw();near(compiled.f(.25),2);near(fourierSamples().evaluate(1).abs(),2*S.T,1e-5)
      });
      test('kit',()=>{S=experiment('kit','compute',{raw:'a+sin(pi/2)'});render();changeControl('p.a',2);redraw();near(extra.calcValue,3)});
      return {count,fails,trace}
    });
    console.log(res.count+' numerical and structural checks, '+res.fails.length+' issues, '+errors.length+' page errors.');
    if(res.fails.length)console.log(JSON.stringify(res.fails));
    assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);assert.equal(res.fails.length,0)
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
