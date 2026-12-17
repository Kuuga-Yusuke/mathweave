'use strict';
// 原始输入、符号、各图独有的参数分开保存。只变换已通过数学解析器的树。
const opOf=n=>Array.isArray(n)?n[0]:'';
const isOp=(n,...ops)=>ops.includes(opOf(n));
const dependsOn=(n,x)=>Array.isArray(n)?n.slice(1).some(v=>dependsOn(v,x)):n===x;
const usesAny=(n,vars)=>[...vars].some(x=>dependsOn(n,x));
const walkReplace=(n,f)=>Array.isArray(n)?[n[0],...n.slice(1).map(v=>walkReplace(v,f))]:f(n);
const swapSymbols=(n,dict)=>walkReplace(n,k=>typeof k==='string'&&Object.hasOwn(dict,k)?dict[k]:k);
const negTerm=a=>typeof a==='number'?-a:isOp(a,'neg')?a[1]:['neg',a];
const isMinus=a=>typeof a==='number'?a<0:isOp(a,'neg');
function sumTerm(a,b){
  if(a===0)return b;if(b===0)return a;
  return isMinus(b)?['-',a,negTerm(b)]:['+',a,b]
}
function mulTerm(a,b){
  if(a===1)return b;if(b===1)return a;
  if(a===-1)return negTerm(b);if(b===-1)return negTerm(a);
  return ['*',a,b]
}
const powerTerm=(a,n)=>n===0?1:n===1?a:['^',a,n];
const niceZero=v=>abs(v)<1e-11?0:+v.toPrecision(13);
function smartValue(a,env={}){
  try{return compileTree(a,params+'xyzt').evalAt(env)}catch{return NaN}
}
const rawNum=a=>typeof a==='number'?a:smartValue(a);
// 有界展开，按常数项起升幂排列。不消去含有变量的分母。
function polynomial(n,axis,degree=4){
  const plus=(a,b)=>a===0?b:b===0?a:typeof a==='number'&&typeof b==='number'?a+b:sumTerm(a,b);
  const times=(a,b)=>a===0||b===0?0:typeof a==='number'&&typeof b==='number'?a*b:mulTerm(a,b);
  function prod(p,q){
    if(!p||!q||p.length+q.length>degree+2)return;
    let r=Array(p.length+q.length-1).fill(0);
    for(let i=0;i<p.length;i++)for(let j=0;j<q.length;j++)r[i+j]=plus(r[i+j],times(p[i],q[j]));
    return r
  }
  let budget=200;
  function go(t){
    if(--budget<0)return;
    if(t===axis)return [0,1];
    if(!dependsOn(t,axis))return [t];
    if(!isOp(t,'neg','+','-','*','/','^','pow'))return;
    const [op,a,b]=t,p=go(a);if(!p)return;
    if(op==='neg')return p.map(negTerm);
    if(op==='^'||op==='pow'){
      if(!Number.isInteger(b)||b<1||b>degree)return;
      let r=p;for(let i=1;i<b;i++)r=prod(r,p);return r
    }
    if(op==='/'){
      if(dependsOn(b,axis)||rawNum(b)===0)return;
      return p.map(v=>v===0?0:['/',v,b])
    }
    const q=go(b);if(!q)return;
    if(op==='*')return prod(p,q);
    return Array.from({length:Math.max(p.length,q.length)},(_,i)=>plus(p[i]??0,op==='-'?negTerm(q[i]??0):q[i]??0))
  }
  const p=go(n);if(p&&JSON.stringify(p).length<1300)return p
}
function outerParts(n,x){
  let amp=1,off=0,core=n;
  for(let j=0;j<15&&Array.isArray(core);j++){
    let [op,a,b]=core,ca=!dependsOn(a,x),cb=!dependsOn(b,x);
    if(op==='neg'){amp=negTerm(amp);core=a;continue}
    if(op==='*'&&(ca||cb)){amp=mulTerm(amp,ca?a:b);core=ca?b:a;continue}
    if(op==='/'&&cb){amp=['/',amp,b];core=a;continue}
    if(['+','-'].includes(op)&&(ca||cb)){
      let add=ca?a:op==='-'?negTerm(b):b;
      off=sumTerm(off,mulTerm(amp,add));
      if(ca&&op==='-')amp=negTerm(amp);
      core=ca?b:a;continue
    }
    break
  }
  return {core,amp,off}
}
const smartLetters={amp:'A',freq:'ω',phase:'φ',bias:'D',gain:'A',slope:'k',intercept:'b',base:'a',rate:'k',inner:'c',power:'n',dx:'h',dy:'v',dz:'w',shift:'h',offset:'k',radius:'R',axisA:'a',axisB:'b',ecc:'e'};
const smartLimits={length:[.05,8,.05],positive:[.05,6,.05],log:[.05,6,.05],angle:[-6.3,6.3,.01],wave:[.1,5,.05],power:[-6,8,1],move:[-5,5,.05],scale:[-5,5,.05],int:[1,12,1],ecc:[0,.99,.01],hyp:[1.01,3,.01],unit:[0,1,.01],rose:[1,10,1]};
function buildModel(original,opt){
  const {path,axes='x',key='raw',complex=false}=opt;
  const x=axes[0],named=opt.named||[...params].filter(k=>!axes.includes(k)).join('');
  const letters=[...named].filter(k=>dependsOn(original,k));
  const state=opt.state||S;
  state.p??={};state.ranges??={};
  let tune=get(path,state);
  if(!tune||typeof tune!=='object'||Array.isArray(tune)){tune={};set(path,tune,state)}
  const paramPath=opt.paramPath||'p',env=get(paramPath,state);
  const shape={original,opt,axes,letters,tune,path,key,kind:'general',title:opt.title||'复合函数',roles:{},fields:[],moves:[],env};
  const {fields,moves,roles}=shape,bound=new Map();
  for(let letter of letters)if(!finite(env[letter]))env[letter]=1;
  const value=v=>smartValue(v,env);
  function bind(id,label,init,range='scale',sym=smartLetters[id]||id,group='fields'){
    let letter=typeof init==='string'&&letters.includes(init)?init:isOp(init,'neg')&&letters.includes(init[1])?init[1]:null;
    let signed=letter&&isOp(init,'neg')?-1:1,n=value(init);
    if(!finite(n)||!letter&&usesAny(init,letters))return init;
    let loc=path+'.'+id;
    if(letter){
      loc=paramPath+'.'+letter;sym=letter;
      if(range==='log'&&n===1&&opt.defaultLog?.has(letter))env[letter]=2;
      n=env[letter]
    }else if(!finite(tune[id]))tune[id]=n;
    if(bound.has(loc)){
      roles[id]={...bound.get(loc),signed,shared:true};return init
    }
    const d={id,label,init,base:n,letter,sym,loc,range,signed,group};
    if(letter&&signed<0)d.label=label+'（取相反数）';
    roles[id]=d;shape[group].push(d);bound.set(loc,d);
    return letter?init:'@'+id
  }
  function addNamed(){
    for(const letter of letters)if(!bound.has(paramPath+'.'+letter))bind('letter'+letter,'自定义参数',letter,'scale',letter)
  }
  const withType=(kind,title)=>Object.assign(shape,{kind,title});
  const lift=(v,coef,off)=>sumTerm(mulTerm(coef,v),off);
  const variable=(v,c,b)=>sumTerm(mulTerm(c,v),b);
  const affine=n=>polynomial(n,x,1);
  function basic(){
    if(axes.length!==1||complex)return;
    let {core,amp,off}=outerParts(original,x);
    let op=opOf(core),arg=core?.[1],b=core?.[2];
    if(['sin','cos','tan','cot','sec','csc'].includes(op)){
      const a=affine(arg);if(!a||a.length<2)return;
      withType('wave',({sin:'正弦',cos:'余弦',tan:'正切',cot:'余切',sec:'正割',csc:'余割'})[op]+'函数');shape.wave=op;
      const A=bind('amp',['sin','cos'].includes(op)?'振幅系数':'纵向系数',amp),B=bind('freq',x==='q'?'角度倍数':'频率系数',a[1],x==='q'&&Number.isInteger(value(a[1]))&&value(a[1])>0?'rose':'wave');
      const C=bind('phase','初相位 · 弧度',a[0],'angle'),D=bind('bias',x==='q'?'极径偏移':'基线高度',off);
      return lift([op,variable(x,B,C)],A,D)
    }
    if(op==='exp'||['^','pow'].includes(op)&&!dependsOn(arg,x)&&dependsOn(b,x)){
      const a=affine(op==='exp'?arg:b);
      if(a?.length===2&&value(op==='exp'?'e':arg)>0){
        withType('exp','指数函数');
        const A=bind('amp','外部系数',amp),B=bind('base','指数底数',op==='exp'?'e':arg,'positive');
        const R=bind('rate','指数系数',a[1]),C=bind('inner','指数常数项',a[0]),D=bind('bias','纵向偏移',off);
        return lift(['^',B,variable(x,R,C)],A,D)
      }
    }
    if(['logbase','log','lg','ln'].includes(op)){
      const a=affine(arg),base=op==='logbase'?b:op==='lg'?10:'e';
      if(a?.length===2&&!dependsOn(base,x)){
        withType('log','对数函数');
        const A=bind('amp','外部系数',amp),B=bind('base','对数底数',base,'log');
        const R=bind('rate','真数系数',a[1]),C=bind('inner','真数常数项',a[0]),D=bind('bias','纵向偏移',off);
        return lift(['logbase',variable(x,R,C),B],A,D)
      }
    }
    if(op==='/'&&!dependsOn(arg,x)&&affine(b)?.length===2){
      const a=affine(b);withType('reciprocal','反比例型');
      const A=bind('amp','分子系数',mulTerm(amp,arg)),B=bind('rate','分母系数',a[1]),C=bind('inner','分母常数项',a[0]),D=bind('bias','水平渐近线',off);
      return sumTerm(['/',A,variable(x,B,C)],D)
    }
    let p=polynomial(original,x,4);
    if(p&&p.length<=2){
      if(p.length===1){withType('constant',x==='q'?'定半径圆':'常数函数');return bind('intercept',x==='q'?'有向半径':'常数值',p[0])}
      withType('line',x==='q'?'等距螺线':'一次函数');
      return variable(x,bind('slope',x==='q'?'每弧度增量':'斜率',p[1]),bind('intercept',x==='q'?'初始极径':'纵截距',p[0]))
    }
    const pow=['^','pow'].includes(op)&&!dependsOn(b,x),a=pow||['abs','sqrt','cbrt'].includes(op)?affine(arg):null;
    if(a?.length===2&&(!p||p.length>3||value(a[0])!==0||!pow)){
      withType(pow&&b===2?'vertex':pow?'power':op,pow?b===2?'二次函数 · 顶点式':'幂函数':op==='abs'?'绝对值函数':'根式函数');
      const A=bind('amp',b===2?'开口系数':'纵向系数',amp);
      let exp=b===2?2:pow?bind('power','幂指数',b,Number.isInteger(value(b))?'power':'scale'):null;
      const R=bind('rate','内层系数',a[1]),C=bind('inner','内层常数项',a[0]),D=bind('bias','纵向偏移',off);
      const u=variable(x,R,C);return lift(pow?['^',u,exp]:[op,u],A,D)
    }
    if(p){
      const degree=p.length-1;
      withType('poly',['常数函数','一次函数','二次函数','三次函数','四次函数'][degree]);shape.degree=degree;
      let result=0;
      for(let i=degree;i>=0;i--){
        const coef=bind('coef'+i,['常数项','一次项系数','二次项系数','三次项系数','四次项系数'][i],p[i],'scale','abcde'[degree-i]);
        result=sumTerm(result,i?mulTerm(coef,powerTerm(x,i)):coef)
      }
      return result
    }
  }

  function composite(){
    if(isOp(original,'cases')){
      withType('piece',L('分段函数','Piecewise function'));addNamed();
      return mulTerm(bind('gain','整体倍数',1),original)
    }
    if(complex)withType('complex','复变函数');
    else if(!axes.length)withType('constant','数值表达式');
    else if(axes.length>1)withType('multi',opt.title||'多元函数');
    else if(isOp(original,'/'))withType('rational','有理式与商');
    else if(isOp(original,'if'))withType('piece','分段函数');
    let count=0;
    function scan(a,parent='',place=0){
      if(count>=7)return a;
      if(typeof a==='number'){
        if(['^','pow'].includes(parent)&&place===2&&Number.isInteger(a)&&a===2&&!complex)return a;
        let label=place===2&&['^','pow'].includes(parent)?'幂指数':parent==='logbase'&&place===2?'对数底数':parent==='*'?'乘法系数':parent==='/'?place===1?'分子常数':'分母常数':['<','>','<=','>='].includes(parent)?'分界点':'常数';
        return bind('literal'+(++count),label+' '+fmt(a,4),a,label==='对数底数'?'log':label==='幂指数'&&Number.isInteger(a)?'power':'scale','c_'+count)
      }
      if(!Array.isArray(a))return a;
      if(isOp(a,'sin','cos','tan')&&axes.length){
        const axis=[...axes].find(key=>dependsOn(a[1],key))||x;
        const u=polynomial(a[1],axis,1);
        if(u?.length===2&&count<5){
          let index=++count;const c=bind('freq'+index,'频率系数 · '+a[0],u[1],'wave','ω_'+index),d=bind('phase'+index,'相位 · '+a[0],u[0],'angle','φ_'+index);
          return [a[0],variable(axis,c,d)]
        }
      }
      if(isOp(a,'exp')||isOp(a,'^')&&a[1]==='e'){
        const arg=a[0]==='exp'?a[1]:a[2],u=axes.length===1?affine(arg):null;
        if(u?.length===2&&count<6){
          let index=++count;
          const c=bind('rate'+index,'指数系数',u[1],'scale','k_'+index);
          return ['^','e',variable(x,c,u[0])]
        }
      }
      return [a[0],...a.slice(1).map((u,i)=>scan(u,a[0],i+1))]
    }
    let part=scan(original);
    addNamed();
    if(!axes.length&&fields.length)return part;
    return mulTerm(bind('gain',complex?'外部实系数':opt.gainLabel||'整体倍数',1),part)
  }
  const custom=opt.special?.({original,bind,shape,withType,variable,lift,affine,value});
  const template=custom??basic()??composite();
  addNamed();shape.template=template;
  if(!opt.noMove){
    const shifts=opt.moves||(complex?[['dx','沿实轴平移','h'],['dy','沿虚轴平移','v'],['dz','输出实部偏移','u'],['di','输出虚部偏移','w']]:
      axes==='xy'?[['dx','沿 x 轴平移','h'],['dy','沿 y 轴平移','k'],['dz','沿 z 轴平移','v']]:
      [['dx',x==='q'?'角度平移 · 弧度':x==='t'?'时间平移':'水平平移','h'],['dy',x==='q'?'极径增量':'竖直平移','v']]);
    for(const [id,label,sym] of shifts)bind(id,label,0,'move',sym,'moves')
  }
  if(opt.locusScale&&!opt.noMove){
    if(axes==='t'&&polynomial(original,'t',1))bind('drift',L('线性增量','Linear term'),0,'scale','v','moves');
    if(axes==='xy'){
      bind('stretchX',L('横向伸缩','Horizontal scale'),1,'length','s_x','moves');
      bind('stretchY',L('纵向伸缩','Vertical scale'),1,'length','s_y','moves')
    }else bind('stretch',axes==='q'?L('极径倍率','Radius scale'):L('分量伸缩','Component scale'),1,'length','s','moves')
  }
  shape.val=id=>{
    const d=roles[id];
    if(!d)return 0;
    return (d.letter?(opt.fixed||env)[d.letter]:tune[d.id])*d.signed
  };
  shape.assign=(id,n)=>{
    let d=roles[id];if(!d||!finite(n)||opt.fixed||abs(n)>1e7)return;
    set(d.loc,n*d.signed,state)
  };
  shape.all=[...fields,...moves];
  shape.signature=()=>shape.all.map(d=>shape.val(d.id)).join('|');
  shape.changed=()=>shape.all.some(d=>!d.letter&&d.base!==tune[d.id]);
  shape.tree=(numeric=false)=>{
    const altered=(opt.noMove?shape.all:fields).some(d=>!d.letter&&d.base!==tune[d.id]);
    const subs=Object.fromEntries(shape.all.filter(d=>!d.letter).map(d=>['@'+d.id,d.base===tune[d.id]?d.init:tune[d.id]]));
    let tree=altered?tidyTree(swapSymbols(template,subs)):original;
    const h=shape.val('dx'),v=shape.val('dy'),w=shape.val('dz');
    if(isOp(original,'cases')&&axes==='x'){
      // Keep transformed conditions and values together. This makes the
      // displayed expression editable again, including after translations.
      const a=shape.val('gain'),branches=h?swapSymbols(original,{x:sumTerm('x',-h)}):original;
      tree=branches.map((t,j)=>j%2?sumTerm(a===0?['*',0,t]:mulTerm(a,t),v):t)
    }else if(opt.transform)tree=opt.transform(tree,shape);
    else if(complex){
      let z=h?sumTerm('z',-h):'z';
      if(v)z=sumTerm(z,mulTerm(-v,'i'));
      tree=sumTerm(swapSymbols(tree,{z}),w);
      if(shape.val('di'))tree=sumTerm(tree,mulTerm(shape.val('di'),'i'))
    }else if(axes==='xy'){
      const u=sumTerm('x',-h),q=sumTerm('y',-v);
      const sx=shape.val('stretchX')||1,sy=shape.val('stretchY')||1;
      tree=sumTerm(swapSymbols(tree,{x:sx===1?u:['/',u,sx],y:sy===1?q:['/',q,sy]}),w)
    }else if(opt.locusScale&&shape.val('stretch')&&shape.val('stretch')!==1){
      if(h)tree=swapSymbols(tree,{[x]:sumTerm(x,-h)});
      tree=axes==='q'?mulTerm(shape.val('stretch'),sumTerm(tree,v)):sumTerm(mulTerm(shape.val('stretch'),tree),v)
    }else if(h||v)tree=sumTerm(swapSymbols(tree,{[x]:sumTerm(x,-h)}),v);
    if(axes==='t'&&shape.val('drift'))tree=sumTerm(tree,mulTerm(shape.val('drift'),'t'));
    if(numeric&&letters.length)tree=tidyTree(swapSymbols(tree,Object.fromEntries(letters.map(k=>[k,(opt.fixed||env)[k]]))));
    return tree
  };
  shape.refresh=()=>{
    let sig=shape.signature();if(sig===shape.sig)return false;
    shape.sig=sig;
    const ast=shape.tree(),actual=letters.length?shape.tree(true):ast;
    shape.ast=ast;shape.num=actual;
    // Keep the evaluation tree (including its domain) and slider bindings intact.
    const moved=['dx','dy','dz','di','drift'].some(id=>shape.val(id)!==0);
    const display=t=>smartTex(moved?translatedFormula(t,axes):t,axes);
    shape.tex=display(ast);shape.numTex=actual===ast?shape.tex:display(actual);
    shape.fn=compileTree(actual,axes,complex).evalAt;
    return true
  };
  shape.refresh();
  return shape
}
function tidyTree(t){
  if(!Array.isArray(t))return t;
  const [op,...v]=t,[a,b]=v.map(tidyTree);
  if(op==='neg')return negTerm(a);
  if(op==='+')return sumTerm(a,b);
  if(op==='-')return sumTerm(a,negTerm(b));
  if(op==='*'){
    const monomial=t=>typeof t==='number'||typeof t==='string'&&'xyztuvq'.includes(t)||isOp(t,'^')&&Number.isInteger(t[2])&&t[2]>0&&monomial(t[1])||isOp(t,'*')&&monomial(t[1])&&monomial(t[2]);
    if(a===0&&monomial(b)||b===0&&monomial(a))return 0;
    return mulTerm(a,b)
  }
  if(op==='^'&&b===1)return a;
  if(op==='logbase'&&b==='e')return ['ln',a];
  return [op,...v.map((k,i)=>i===0?a:i===1?b:tidyTree(k))]
}
// Combine shifts inside functions as well as outside them. Never cancel a
// variable denominator or turn a root, a log or a parameter into a decimal.
function translatedFormula(tree,axes){
  function split(t){
    if(finite(t))return [0,t];
    if(isOp(t,'+','-')&&finite(t[2]))return [t[1],t[0]==='+'?t[2]:-t[2]];
    if(isOp(t,'+')&&finite(t[1]))return [t[2],t[1]];
    return [t,0]
  }
  function add(a,b){
    const c=a+b;
    if(abs(c)<=Number.EPSILON*Math.max(abs(a),abs(b)))return 0;
    // Keep mixed offsets such as π/2 − 1 exact. Rounding a translated
    // breakpoint can move a hole or change which branch owns the endpoint.
    if(a&&b&&(toTex(a).includes('\\pi')||toTex(b).includes('\\pi'))&&!toTex(c).includes('\\pi'))return sumTerm(a,b);
    return c
  }
  function visit(t){
    if(!Array.isArray(t))return t;
    const [op,...args]=t,parts=args.map(visit),[a,b]=parts;
    if(op==='neg'){
      const [u,h]=split(a);
      return typeof u==='string'&&axes.includes(u)?sumTerm(negTerm(u),-h):negTerm(a)
    }
    if(relationOps.has(op)){
      const [u,h]=split(a),[v,k]=split(b);
      if(h&&u==='x'&&finite(b))return [op,u,add(b,-h)];
      if(k&&v==='x'&&finite(a))return [op,add(a,-k),v]
    }
    if(op==='+'||op==='-'){
      const [u,h]=split(a),[v,k]=split(b),sign=op==='+'?1:-1;
      // A shift by e.g. π/2 can also undo a symbolic phase exactly.
      if(h&&(b==='pi'||isOp(b,'/','sqrt')&&!usesAny(b,axes+params))&&rawNum(b)===-sign*h)return u;
      if(h||k){
        const c=add(h,sign*k);
        if(finite(c))return sumTerm(sumTerm(u,sign===1?v:negTerm(v)),c)
      }
      return sumTerm(a,sign===1?b:negTerm(b))
    }
    if(op==='*'&&(finite(a)||finite(b))){
      const [scale,arg]=finite(a)?[a,b]:[b,a], [u,h]=split(arg);
      if(h&&finite(scale*h)&&typeof u==='string'&&axes.includes(u))return sumTerm(mulTerm(scale,u),scale*h);
      if(finite(arg)&&finite(scale*arg))return scale*arg;
      return mulTerm(a,b)
    }
    return [op,...parts]
  }
  const result=visit(tree);
  // Prefer a shorter polynomial when translated terms cancel. Keep compact
  // vertex and factored forms if expanding them would add terms.
  if(axes.length===1&&isOp(result,'+','-')){
    const p=polynomial(result,axes);
    if(p?.every(Number.isSafeInteger)){
      const flat=p.reduceRight((s,c,i)=>{
        if(!c)return s;
        const term=mulTerm(abs(c),powerTerm(axes,i));
        return sumTerm(s,c<0?negTerm(term):term)
      },0);
      if(JSON.stringify(flat).length<JSON.stringify(result).length)return flat
    }
  }
  return result
}
function smartTex(tree,axes='x'){
  let tex=toTex(tree);
  if(axes.includes('q'))tex=tex.replace(/(?<![a-z])q(?![a-z])/g,'\\theta ');
  return tex
}
function smartExpression(raw,axes,path='tune',opt={}){
  const named=[...params].filter(k=>!axes.includes(k)).join(''),math=compile(raw,axes+named,opt.complex);
  const defaultLog=new Set(math.used.filter(k=>!axes.includes(k)&&!finite((opt.state||S).p?.[k])));
  return buildModel(math.ast,{axes,path,...opt,defaultLog})
}
function smartSlider(d){
  let [lo,hi,step]=smartLimits[d.range]||smartLimits.scale;
  let v=get(d.loc);
  if((d.range==='wave'||d.range==='rose')&&v<=0)lo=-5;
  if(d.range==='angle'){lo=-6.3;hi=6.3}
  if(d.range==='power'&&!Number.isInteger(v))step=.05;
  if(d.range==='log'&&v>hi)hi=Math.max(12,v);
  const quick=d.range==='angle'?ib('angleList:'+d.loc,'pi','常用弧度值','angle-quick',14):'';
  return slider(d.loc,d.sym,lo,hi,step,d.label,true,undefined,d.label).replace('<input class="val"',quick+'<input class="val"')
}
function smartGroup(title,body,open=false,kind='',tip=''){
  return `<details class="smart-more ${kind}" ${open?'open':''}><summary>${I('chevron-right',15)}<span>${title}</span>${tip?'<small>'+tip+'</small>':''}</summary>${body}</details>`
}
function smartFields(model,limit=3){
  const {fields,moves}=model;
  let main=fields.slice(0,limit),more=fields.slice(limit);
  const rows=list=>'<div class="sliders smart-sliders">'+list.map(smartSlider).join('')+'</div>';
  let body=rows(main);
  if(more.length)body+=smartGroup('更多参数',rows(more),more.some(d=>get(d.loc)!==d.base),'',more.map(d=>esc(d.sym)).join(' · '));
  if(moves.length){
    let hint=model.opt.hint|| (model.axes==='x'?'横向看括号内的反号，竖向看括号外的同号。':model.axes==='xy'?'输入坐标减去位移，高度加上位移。':model.axes==='z'?'自变量的平移改变着色位置，输出的偏移改变函数值。':'输入减去位移，输出加上位移。');
    const teach=model.axes==='x'?formula('g(x)=f(x-h)+v'):'';
    body+=smartGroup(model.opt.shiftLabel||'平移图像',rows(moves)+'<div class="move-help">'+teach+hint+'</div>',moves.some(d=>get(d.loc)!==0),'moves',model.axes==='x'?'左加右减 · 上加下减':'')
  }
  return body
}
function findSmartField(key){return (compiled.models||[]).flatMap(m=>m.all).find(d=>d.loc===key)}
function rangeGuard(key,v,manual=false){
  let d=findSmartField(key);
  if(key.startsWith('p.'))d=(compiled.models||[]).flatMap(m=>m.all).find(f=>f.loc===key&&f.range==='log')||d;
  if(!d)return v;
  const range=d.range;
  if(range==='length'&&v<=0){if(manual)throw Error('长度须大于零');return .05}
  if(range==='nonneg'&&v<0){if(manual)throw Error('离心率不能为负数');return 0}
  if(['positive','log'].includes(range)&&v<=0){
    if(manual)throw Error('底数必须大于 0');
    return .05
  }
  if(range==='log'&&v===1){
    if(manual)throw Error('对数的底数不能为 1');
    return get(key)<1?1.05:.95
  }
  return v
}



function smartHeader(title,color=colors[0],actions='',short=''){
  return section('参数控制',row('<span class="model-badge" style="--series:'+color+'">'+(short?K(short)+' · ':'')+esc(title)+'</span>'+actions,'smart-title'),'section')
}
function revealPanel(id,open=false){
  const el=$(id),scroll=$('scroll');if(!el||!scroll)return;
  if(open&&el.tagName==='DETAILS')el.open=true;
  if(document.body.classList.contains('folded'))setPanelMode('');
  const a=el.getBoundingClientRect(),b=scroll.getBoundingClientRect();
  const min=Math.min(a.height,230,b.height-8);
  if(a.top<b.top-2||a.top+min>b.bottom+4)scroll.scrollTo({top:Math.max(0,scroll.scrollTop+a.top-b.top-6),behavior:'smooth'})
}
function smartTip(m){
  const val=m.val,has=(...keys)=>keys.every(k=>m.roles[k]);
  let txt='',h=val('dx'),v=val('dy');
  if(m.kind==='wave'&&has('amp','freq','phase')){
    const A=val('amp'),B=val('freq'),C=val('phase'),osc=['cos','sin'].includes(m.wave);
    const period=['tan','cot'].includes(m.wave)?PI:TAU;
    if(!B||!A)txt='系数为零时，没有最小正周期。';
    else txt=(osc?'振幅 '+pretty(abs(A))+'　':'')+(m.axes==='q'?'极径周期 ':'周期 ')+pretty(period/abs(B))+(m.axes==='x'?'　'+(h-C/B===0?'无相移':(h-C/B>0?'右移 ':'左移 ')+pretty(abs(h-C/B))):'')
  }
  if(m.kind==='line'&&has('slope','intercept')&&m.axes==='x'){
    const b=val('intercept')+v-val('slope')*h;
    txt=h||v?'平移后，纵截距为 '+pretty(b):'向右走 1，纵坐标'+(val('slope')?'变化 '+pretty(val('slope')):'不变')+'。'
  }
  if(m.kind==='poly'&&m.degree===2&&has('coef2','coef1','coef0')){
    const a=val('coef2'),b=val('coef1'),c=val('coef0');
    txt=a?'顶点 '+coordText(h-b/(2*a),v+c-b*b/(4*a))+'　开口朝'+(a>0?'上':'下'):'二次项为零，图像退化为直线。'
  }
  if((m.kind==='log'||m.kind==='reciprocal')&&has('rate','inner')){
    const a=val('rate'),b=val('inner'),log=m.kind==='log';
    txt=log&&val('base')===1?'对数底数不能为 1。':!a?(log&&b<=0||!log&&!b?'当前参数下无定义。':'内层为常数。'):(log?'定义域为 x '+(a>0?'> ':'< '):'排除 x = ')+pretty(h-b/a,4)
  }
  if(m.kind==='exp'&&has('base','bias','rate'))txt=val('base')===1||!val('rate')||!val('amp')?'图像为常数函数。':'水平渐近线 y = '+pretty(val('bias')+v);
  return txt
}
function syncModelTip(m){
  const el=$('modelTip');if(!el||!m)return;
  const tip=smartTip(m);el.hidden=!tip;
  if(el.textContent!==tip)el.textContent=tip
}
function resetModel(m){
  if(!m)return;
  if(S.type==='polar'){S.poleX=S.poleY=0;delete S.locPin;delete S.onMirror}
  if(isLocus()){delete S.pick;delete S.locPin}
  for(let d of m.all){
    if(!d.letter)set(d.loc,d.base);
    else{
      const p=m.opt.owner?.initial||S.initial||examples[S.mod][S.index].data.p||{};
      set(d.loc,p[d.letter]??(m.conic?.named?(d.id==='axisA'?4:d.id==='axisB'?2.5:d.id==='radius'?3:0):d.range==='log'?2:1))
    }
  }
}


function chosenModel(){
  return compiled.models?.find(m=>m.key===S.part)||compiled.models?.[0]
}
function setupModels(models){
  compiled.models=models;compiled.model=chosenModel();
  if(!compiled.model)return;
  S.part=compiled.model.key;
  compiled.modelSig=models.map(m=>m.sig).join(';')
}
function refreshModels(){
  if(!compiled.models)return false;
  let changed=false;
  for(const m of compiled.models)if(m.refresh())changed=true;
  if(changed)compiled.modelSig=compiled.models.map(m=>m.sig).join(';');
  return changed
}
function modelEq(key,prefix,color){
  let m=compiled.models?.find(q=>q.key===key);
  if(!m)return '';
  const sel=chosenModel()===m;
  return `<div style="--series:${color}" class="equation ${sel?'current':''}"><button class="swatch" style="--color:${color}" data-act="modelSelect:${key}" title="显示参数" aria-pressed="${sel}">${I('wave',17)}</button><button data-prefix="${esc(prefix)}" id="meq-${key}" data-act="edit:${key}" class="math-btn" title="编辑公式，支持 LaTeX">${K(prefix+m.tex)}</button>${ib('edit:'+key,'square-pen','编辑公式')}</div>`
}
function syncModelEquations(){
  for(const m of compiled.models||[]){
    const el=$('meq-'+m.key);if(!el)continue;
    const tex=(!(S.showLetters&&m.letters.length)&&normalizedConicTex(m))||(el.dataset.prefix||'')+(m.letters.length&&!S.showLetters?m.numTex:m.tex);
    if(el.lastTex!==tex){el.innerHTML=K(tex);el.lastTex=tex;fitFormula(el)}
  }
  syncModelTip(chosenModel())
}
function modelPanel(collapsible=false,limit=3){
  let m=chosenModel();if(!m)return '';
  const color=m.key==='Y'||m.key==='high'?colors[2]:m.key==='Z'?colors[1]:colors[0];
  const multi=compiled.models.length>1;
  let tools=ib('modelLock',S.frozen?'lock-keyhole':'lock-keyhole-open',S.frozen?'解锁函数':'锁定当前形状',S.frozen?'blue':'',16)+ib('modelReset','rotate-ccw','重置本组参数','',16);
  let opts=multi?'<div class="model-pick">'+compiled.models.map(q=>button('modelSelect:'+q.key,'',q.opt.name||q.key.toLowerCase()+' 分量',q===m?'active':'')).join('')+'</div>':'';
  if(S.type==='param2'&&S.component&&pairedAxes())opts+=button('combinePair','circle','联合调节半轴','smart-link');
  let inner='<div class="smart-block">'+(collapsible?row('<span class="model-badge" style="--series:'+color+'">'+esc(m.title)+'</span>'+tools,'smart-title'):smartHeader(m.title,color,tools))+opts+
   (S.frozen?'<div class="math-tip">形状已固定，解锁后可调整参数。</div>':
    '<div class="smart-block">'+smartFields(m,limit)+extraConicFields(m)+(m.letters.length?check('showLetters','在公式中保留参数字母'):'')+'<div id="modelTip" class="math-tip" hidden></div></div>')+'</div>';
  return collapsible?smartGroup('参数控制',inner,!!S.inspectorOpen,'model-drawer',esc(m.title)).replace('<details ','<details id="inspector" '):'<div id="inspector">'+inner+'</div>'
}
function modelFocus(key,scroll=true,select=false){
  if(select&&S.type==='param2')S.component=true;
  if(!compiled.models?.length)return;
  stopMotion();const m=compiled.models.find(m=>m.key===key)||chosenModel();
  S.part=m.key;compiled.model=m;S.inspectorOpen=true;paintPanel();requestDraw();persist();if(scroll)revealPanel('inspector',true)
}
Object.assign(actions,{
  modelSelect(key){modelFocus(key,true,true);flashMath('select',null)},
  modelLock(){saveUndo();S.frozen=!S.frozen;if(S.frozen&&S.tool==='adjust')S.tool='pan';S.inspectorOpen=true;render()},
  modelReset(){
    if(S.frozen)return toast('先解锁即可重置参数');
    saveUndo();resetModel(chosenModel());S.inspectorOpen=true;render()
  }
});
document.addEventListener('toggle',ev=>{if(ev.target.id==='inspector'&&ev.target.isConnected){S.inspectorOpen=ev.target.open;persist()}},true);


// 两个自变量的常见二次函数。只抽取数值系数，不把含有字母的约束拆散。
function quadraticSurface({original,shape,bind,withType}){
  if(usesAny(original,params))return;
  const px=polynomial(original,'x',2);if(!px)return;
  const grid=px.map(a=>polynomial(a,'y',2)?.map(rawNum));
  if(grid.some((r,i)=>!r||r.some((v,j)=>!finite(v)||i+j>2&&v!==0)))return;
  const terms=[['xx',2,0,'x² 系数'],['yy',0,2,'y² 系数'],['xy',1,1,'交叉项 xy'],['x',1,0,'x 方向斜率项'],['y',0,1,'y 方向斜率项'],['const',0,0,'常数项']];
  let quad=terms.slice(0,3).some(([k,i,j])=>grid[i]?.[j]);
  withType(quad?'quadraticSurface':'plane',quad?'二次曲面':'平面');
  let result=0;
  for(const [idx,[k,i,j,label]] of terms.slice(quad?0:3).entries()){
    const coef=bind('surf'+k,label,grid[i]?.[j]??0,'scale','abcdef'[idx]);
    result=sumTerm(result,mulTerm(coef,mulTerm(powerTerm('x',i),powerTerm('y',j))))
  }
  return result
}
function animatedInput(){
  return !!(anim||extra.tuning)
}
function previewWhileTuning(){
  if(!['complex','space','signal'].includes(S.mod))return;
  extra.tuning=true;clearTimeout(extra.tuningTimer);
  const state=extra;
  extra.tuningTimer=setTimeout(()=>{if(extra===state){state.tuning=false;requestDraw()}},135)
}


function angleList(key,_,el){
  menu(el,'<div class="angle-menu">'+[-1,-.5,-.25,0,1/6,.25,1/3,.5,1].map(t=>`<button data-act="angleSet:${key}:${t}">${K(radTex(PI*t))}</button>`).join('')+'</div>')
}
Object.assign(actions,{
  angleList,
  angleSet(key,v){closeMenu();try{inputNumber(key,+v*PI)}catch(e){toast(e.message)}},
  ghost(i){
    const c=S.curves[i];saveUndo();c.ghost=!c.ghost;render();
    if(c.ghost)notice('灰色虚线是原图。调整参数后观察两条曲线的差异。',3900)
  }
});
const entryTemplates={
  plot:[['一次','2x-1'],['二次','(x-1)^2-2'],['正弦','2\\sin(2x+\\frac{\\pi}{3})'],['指数','2^{x-1}+1'],['对数','\\log_{2}(x+1)'],['分段','if(x<0,-x,x^2)'],['椭圆','\\frac{x^2}{16}+\\frac{y^2}{9}=1'],['极坐标','\\rho=4\\cos(2\\theta)'],['参数方程','x=4cos(t); y=2sin(t)']],
  implicit:[['圆','(x-1)^2+(y+1)^2=9'],['椭圆','x^2/16+y^2/9=1'],['双曲线','x^2/9-y^2/4=1'],['抛物线','y^2=8x'],['直线','2x+3y=4'],['旋转二次曲线','x^2+xy+2y^2=8']],
  polar:[['圆','4\\cos\\theta'],['直线','3/(cos(q)+sin(q))'],['玫瑰线','4\\cos(3\\theta)'],['心形线','2(1-\\cos\\theta)'],['圆锥曲线','2/(1+0.6cos(q))'],['螺线','0.5\\theta']],
  param2:[['直线','x=1+t*cos(a);y=-1+t*sin(a)'],['椭圆','x=4cos(t);y=2sin(t)'],['抛物线','x=2t;y=t^2-2'],['李萨如图形','x=4sin(3t);y=3sin(2t)'],['摆线','x=t-sin(t)-pi;y=1-cos(t)'],['四尖星形线','x=4cos(t)^3;y=4sin(t)^3']]
};
function showKeys(i){
  const choices=entryTemplates[S.type]||[],el=$('keys');
  el.classList.toggle('template-keys',+i===3);
  el.innerHTML=+i===3?choices.map(([name,raw],j)=>button('template:'+j,'',name,'',raw)).join(''):keys[i].map(([label],j)=>`<button data-act="insert:${i}:${j}" aria-label="${esc(keys[i][j][1])}">${K(label)}</button>`).join('');
  $$('.keytabs button').forEach((b,j)=>b.classList.toggle('active',+i===j))
}
actions.template=i=>{
  const data=entryTemplates[S.type]?.[i];if(!data)return;
  let el=$('formula-entry');el.focus();el.value=data[1];el.setSelectionRange(el.value.length,el.value.length);previewFormula()
};
keys[1].push(['\\theta','\\theta '],['\\varphi','\\varphi '],['\\omega','\\omega '],['\\rho','\\rho '],['\\alpha','\\alpha '],['\\beta','\\beta ']);
