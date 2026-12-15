'use strict';
// 把图上一个点的两种表示分开。r 可以为负，标准距离 ρ 非负。
const polarOf=(x,y)=>{
  const rho=Math.hypot(x,y);
  let phi=rho<1e-10?null:Math.atan2(y,x);if(phi<0)phi+=TAU;
  if(phi!=null&&abs(phi-TAU)<1e-10)phi=0;
  return {rho,phi}
};
const radTex=t=>{
  if(t==null)return '\\text{任意}';
  if(abs(t)<1e-10)return '0';
  for(let d=1;d<=24;d++){
    const k=Math.round(t*d/PI);
    if(abs(t-k*PI/d)<1e-9){
      let a=(abs(k)===1?'':abs(k))+'\\pi';
      return (k<0?'-':'')+(d===1?a:'\\frac{'+a+'}{'+d+'}')
    }
  }
  return texNum(t,4)
};
function polarPointText(p){
  const {rho,phi}=polarOf(p.x,p.y);
  return phi==null?'极点 · 方位角任意':'ρ = '+pretty(rho,3)+'　φ ≈ '+pretty(phi*180/PI,2)+'°'
}
function shortExpr(n,axis='x'){return smartTex(tidyTree(n),axis)}
const unitVector=t=>[['cos',t],['sin',t]];
const square=u=>['^',u,2];
const fracTerm=(n,d)=>d===1?n:d===-1?negTerm(n):['/',n,d];
const affTerm=(x,a,b=0)=>sumTerm(a===0?0:mulTerm(a,x),b);
function angleLinear(node,x='q',k=1){
  // c + a cos(kx) + b sin(kx)，允许一次相位展开。
  const clean=v=>v?.map(niceZero);
  function unpack(n){
    if(!dependsOn(n,x)){const a=rawNum(n);if(finite(a))return [a,0,0];return}
    if(!Array.isArray(n))return;
    const [op,a,b]=n;
    if(op==='neg')return unpack(a)?.map(v=>-v);
    if(op==='+'||op==='-'){
      const u=unpack(a),v=unpack(b);
      if(u&&v)return u.map((w,i)=>w+(op==='+'?v[i]:-v[i]));return
    }
    if(op==='*'||op==='/'){
      if(!dependsOn(b,x)&&finite(rawNum(b))&&(op==='*'||rawNum(b)!==0))return unpack(a)?.map(u=>op==='*'?u*rawNum(b):u/rawNum(b));
      if(op==='*'&&!dependsOn(a,x)&&finite(rawNum(a)))return unpack(b)?.map(u=>u*rawNum(a));
      return
    }
    if(op==='cos'||op==='sin'){
      const p=polynomial(a,x,1)?.map(rawNum);if(!p||p.length<2||abs(abs(p[1])-k)>1e-10||!finite(p[0]))return;
      const c=Math.cos(p[0]),s=Math.sin(p[0]),sign=Math.sign(p[1]);
      return op==='cos'?[0,c,-sign*s]:[0,s,sign*c]
    }
  }
  return clean(unpack(node))
}
function polarCartesian(tree){
  const x2=square('x'),y2=square('y'),r2=sumTerm(x2,y2);
  const result=(name,left,right,note)=>({name,tex:shortExpr(left)+'='+shortExpr(right),tree:sumTerm(left,negTerm(right)),note});
  const pair=(a,b)=>sumTerm(affTerm('x',a),affTerm('y',b));
  let row=angleLinear(tree);
  if(row){
    const [c,a,b]=row;
    if(!a&&!b)return result('定半径圆',r2,niceZero(c*c),'两边平方，用 x² + y² = r²。');
    if(!c)return result('过极点的圆',r2,pair(a,b),'两边乘 r，再把 r cos θ 和 r sin θ 换成 x 和 y。');
    const r=pair(a,b);
    if(abs(c)>=Math.hypot(a,b)-1e-10)return result('极径同号的曲线',r2,sumTerm(mulTerm(abs(c),['sqrt',r2]),r),'两边乘 r。极径不变号，用半径的符号选取平方根。'+(abs(c)>Math.hypot(a,b)+1e-10?'乘 r 会额外引入原点，须去掉。':''))
  }
  if(isOp(tree,'/')&&!dependsOn(tree[1],'q')){
    const p=rawNum(tree[1]),q=angleLinear(tree[2]);
    if(q&&p&&finite(p)){
      const [c,a,b]=q,u=pair(a,b);
      if(!c&&(a||b))return result('直线',u,p,'移去非零分母，用 x、y 代入。分母为 0 的角度不取。');
      if(c){
        const right=square(sumTerm(p,negTerm(u)));
        const ecc=Math.hypot(a,b)/abs(c);
        return result(abs(ecc-1)<1e-10?'抛物线':ecc<1?'椭圆':'双曲线',mulTerm(c*c,r2),right,'先分离有向半径 r，再平方消去它。限定角度时，还需回代原式。')
      }
    }
  }
  const two=angleLinear(tree,'q',2);
  if(two&&!two[0]&&(two[1]||two[2])){
    const [_,a,b]=two;
    const right=sumTerm(a?mulTerm(a,['-',x2,y2]):0,b?mulTerm(2*b,['*','x','y']):0);
    return result('二倍角曲线',['^',r2,3],square(right),'用二倍角公式乘以 r²，得到 r³ 的表达式，再两边平方。注意检查角度范围。')
  }
  return null
}
function paramCartesian(X,Y){
  const eqn=(name,l,r,note,extra={})=>({name,tex:shortExpr(l)+'='+shortExpr(r),tree:sumTerm(l,negTerm(r)),note,...extra});
  const p=polynomial(X,'t',1)?.map(rawNum),q=polynomial(Y,'t',1)?.map(rawNum);
  if(p&&q){
    let [x,a=0]=p,[y,b=0]=q;
    if(!finite(x+y+a+b))return;
    if(!a&&!b)return {name:'定点',tex:'(x,y)=('+texNum(x)+','+texNum(y)+')',note:'两个坐标都与 t 无关。'};
    const speed=Math.hypot(a,b);
    const note='方向向量为 '+coordText(a,b,5)+'。从 t = 0 到当前点的距离为 '+(abs(speed-1)<1e-9?'|t|。':pretty(speed,5)+' × |t|。');
    return a?eqn('直线','y',affTerm('x',niceZero(b/a),niceZero(y-b*x/a)),note,{speed}):eqn('竖直线','x',x,note,{speed})
  }
  if(p&&p[1]||q&&q[1]){
    const useX=!!p?.[1],[c,a]=useX?p:q;
    if(!finite(c+a))return;
    const t=fracTerm(sumTerm(useX?'x':'y',-c),a),rhs=swapSymbols(useX?Y:X,{t});
    return eqn('代入消元',useX?'y':'x',rhs,'从'+(useX?'横':'纵')+'坐标解出 t，代入另一式，并保留原参数的取值限制。')
  }
  const u=angleLinear(X,'t'),v=angleLinear(Y,'t');
  if(u&&v){
    const [h,a,b]=u,[k,c,d]=v,D=niceZero(a*d-b*c);
    const x=sumTerm('x',-h),y=sumTerm('y',-k);
    if(D){
      let left;
      if(!b&&!c)left=sumTerm(fracTerm(square(x),niceZero(a*a)),fracTerm(square(y),niceZero(d*d)));
      else if(!a&&!d)left=sumTerm(fracTerm(square(x),niceZero(b*b)),fracTerm(square(y),niceZero(c*c)));
      else left=sumTerm(square(fracTerm(sumTerm(affTerm(x,d),affTerm(y,-b)),D)),square(fracTerm(sumTerm(affTerm(y,a),affTerm(x,-c)),D)));
      const circle=abs(a*a+b*b-c*c-d*d)<1e-10&&abs(a*c+b*d)<1e-10;
      return eqn(circle?'圆':'椭圆',left,1,'分别解出 cos t 与 sin t，再用平方和为 1 消去 t。t 增大时沿'+(D>0?'逆时针':'顺时针')+'方向运动。')
    }
    if(a||b||c||d)return a||b?eqn('线段',y,mulTerm(a?c/a:d/b,x),'两个分量线性相关，只能取直线上的一段。'):eqn('竖直线段','x',h,'横坐标恒定，纵坐标的范围由振幅决定。')
  }
  function trigPower(tree,name){
    const {amp,core,off}=outerParts(tree,'t');
    if(rawNum(off)===0&&isOp(core,'^')&&isOp(core[1],name)&&core[1][1]==='t')return [rawNum(amp),rawNum(core[2])]
  }
  const a=trigPower(X,'cos'),b=trigPower(Y,'sin');
  if(a&&b&&a[1]===b[1]&&a[0]>0&&b[0]>0&&[2,4].includes(a[1])){
    const norm=(x,c)=>a[1]===2?fracTerm(x,c):['sqrt',fracTerm(x,c)];
    return eqn(a[1]===2?'第一象限内的线段':'第一象限内的曲线',sumTerm(norm('x',a[0]),norm('y',b[0])),1,'偶次幂要求 x、y 非负，分别不超过 '+fmt(a[0])+' 和 '+fmt(b[0])+'。保留范围再消去 t。',{restricted:true})
  }
  function reciprocal(t){
    if(!isOp(t,'+','-')||t[1]!=='t'||!isOp(t[2],'/')||t[2][2]!=='t')return;
    return rawNum(t[2][1])*(t[0]==='+'?1:-1)
  }
  let j=reciprocal(X),l=reciprocal(Y);
  if(finite(j)&&j&&j===-l)return eqn('双曲线',['-',square('x'),square('y')],4*j,'作平方差，t² 与倒数平方项同时消去。t 不能为 0，正负两段分别描出两支。');
  return null
}
function poleOrigin(){
 return S.type==='polar'?{x:S.poleX||0,y:S.poleY||0}:{x:0,y:0}
}
function offsetPole(){return S.type==='polar'&&!!(S.poleX||S.poleY)}
function polarProjectionTex(){
 const {x,y}=poleOrigin();
 return 'x='+(x?texNum(x,6)+'+':'')+'r\\cos\\theta,\\quad y='+(y?texNum(y,6)+'+':'')+'r\\sin\\theta'
}
function polarPair(tree){
  const r=swapSymbols(tree,{q:'t'});
  const {x,y}=poleOrigin();
  return unitVector('t').map((f,i)=>sumTerm(mulTerm(r,f),i?y:x))
}
function implicitPolar(tree){
  return swapSymbols(tree,{x:mulTerm('r',['cos','q']),y:mulTerm('r',['sin','q'])})
}


const planeBook={};
function rememberPlane(){
  if(S.mod==='plot'&&!S.exam)planeBook[S.type]=structuredClone(S)
}
function gotoPlane(type,data,remember=true){
  stopMotion();if(modal.open)modal.close();if(S.exam)exitExam();
  if(remember)rememberPlane();
  if(S.mod!=='plot')saved[S.mod]=structuredClone(S);
  saveUndo();
  const i=examples.plot.findIndex(o=>o.type===type);
  S=data?{...fromExample('plot',i),...structuredClone(data),custom:true}:structuredClone(planeBook[type]||fromExample('plot',i));
  render(true)
}
function safeFormula(tree,vars){
  const raw=toTex(tree);
  try{compile(raw,vars);return raw}catch{return null}
}
function intoParamPair(X,Y,opts={}){
  let x=safeFormula(X,'t'+params),y=safeFormula(Y,'t'+params);
  if(!x||!y)return toast('转换后的公式过长，请在推导中分步查看。');
  gotoPlane('param2',{X:x,Y:y,view:{...S.view},...opts})
}
function conicToPair(o){
  const {type,a,b,h,k,c=1,s=0}=o;
  if(type==='line'){
    const α=Math.atan(o.slope);
    return o.vertical?[o.intercept,'t']:[mulTerm(Math.cos(α),'t'),affTerm('t',Math.sin(α),o.intercept)]
  }
  const U=type==='parabola'?mulTerm(a,square('t')):mulTerm(a,[type==='hyperbola'?'sec':'cos','t']);
  const V=type==='parabola'?mulTerm(2*a,'t'):mulTerm(type==='circle'?a:b,[type==='hyperbola'?'tan':'sin','t']);
  return [sumTerm(sumTerm(affTerm(U,c),affTerm(V,-s)),h),sumTerm(sumTerm(affTerm(U,s),affTerm(V,c)),k)]
}
function conicToPolar(o){
  if(!o)return;
  if(o.type==='line'){
    if(!o.intercept)return;
    return ['/',o.intercept,o.vertical?['cos','q']:sumTerm(['sin','q'],affTerm(['cos','q'],-o.slope))]
  }
  if(o.type==='circle'&&!o.h&&!o.k)return o.a;
  if(o.type==='circle'&&abs(Math.hypot(o.h,o.k)-o.a)<1e-10)return sumTerm(affTerm(['cos','q'],2*o.h),affTerm(['sin','q'],2*o.k));
  if(o.type==='ellipse'&&!o.h&&!o.k){
    const q=sumTerm('q',-(o.t||0));
    return ['/',1,['sqrt',['+',fracTerm(square(['cos',q]),o.a**2),fracTerm(square(['sin',q]),o.b**2)]]]
  }
}
function geoImplicit(){
  if(gbEnabled()&&gbCurrent()?.tree)return gbCurrent().tree;
  const {a,b,h,k,type}=S,x=sumTerm('x',-h),y=sumTerm('y',-k);
  if(type==='parabola')return ['-',square(y),mulTerm(4*a,x)];
  if(type==='circle')return ['-',sumTerm(square(x),square(y)),a*a];
  return ['-',[type==='hyperbola'?'-':'+',fracTerm(square(x),a*a),fracTerm(square(y),b*b)],1]
}
function polarDialog(tree,source){
  const rhs=implicitPolar(tree),o=conicData(tree),single=conicToPolar(o);
  const show=single!=null;
  const body='<div class="stack coord-steps"><h3>从直角坐标到极坐标</h3>'+formula(shortExpr(tree)+'=0')+
    '<p>从极点连到曲线上的 P，沿两个坐标轴投影。</p>'+formula('x=r\\cos\\theta,\\qquad y=r\\sin\\theta')+
    '<p>代入原方程，同一个点满足</p>'+formula(shortExpr(rhs,'q')+'=0')+
    (show?result('解出极径'+formula('r='+shortExpr(single,'q'))+'可用 θ 扫描这条曲线。'):'<p class="small">保留 r 与 θ 的关系式，可以同时表示一条射线上的多个交点。切换网格后点选曲线，读取该点的两种坐标。</p>')+
    '</div><div class="dialog-foot">'+button('close','','返回','outline')+button('applyPolar:'+source,'radar',show?'在极坐标中绘制':'叠加极坐标网格','primary')+'</div>';
  showDialog('极坐标表示',body,false,()=>polarDialog(tree,source))
}
function fromCartesianSource(source){
  if(source==='geo')return geoImplicit();
  if(source==='implicit')return sumTerm(compiled.models[0].num,-S.level);
  return ['-','y',compiled.curves[S.selected].model.num]
}
function getLocusCartesian(){
  const [m,n]=compiled.models;
  if(S.type==='polar'){
   const rec=polarCartesian(m.num);
   if(!rec?.tree||!offsetPole())return rec;
   const {x,y}=poleOrigin(),tree=swapSymbols(rec.tree,{x:sumTerm('x',-x),y:sumTerm('y',-y)});
   return {...rec,tree,tex:shortExpr(tree)+'=0',note:L('先用相对于极点的坐标消元，再加上极点的平移量。','Eliminate the angle relative to the pole, then translate back to the fixed axes.')}
  }
  if(S.type==='param2')return paramCartesian(m.num,n.num)
}
function convertSteps(){
  const pol=S.type==='polar',m=compiled.models[0],n=compiled.models[1],record=getLocusCartesian();
  const pair=pol?polarPair(m.num):[m.num,n.num];
  let html='<div class="stack coord-steps">';
  if(pol)html+='<h3>① 将极径分解为两个投影</h3>'+formula('r='+m.numTex)+formula(polarProjectionTex())+
      '<h3>② 令 t = θ，得到同一条参数轨迹</h3>'+formula('x(t)='+shortExpr(pair[0]))+formula('y(t)='+shortExpr(pair[1]));
  else html+='<h3>① 两个坐标共用同一个 t</h3>'+formula('x(t)='+shortExpr(pair[0]))+formula('y(t)='+shortExpr(pair[1]))+
      '<p>每个 t 同时给出横、纵坐标。连起这些点，就得到轨迹。</p>';
  if(record)html+='<h3>'+(pol?'③':'②')+' 消元得到'+record.name+'</h3><p>'+record.note+'</p>'+result(formula(record.tex))+
    '<p class="small">普通方程描述候选轨迹。当前只绘出参数从 '+pretty(S.t0,4)+' 到 '+pretty(S.t1,4)+' 的可取点，消元后仍需检查原范围、分母和符号。</p>';
  else html+=result('保留参数表示能完整记录运动方向和取值范围。当前形式未自动消元，可逐点验证。');
  if(!pol)html+='<h3>同一点的极坐标</h3>'+formula('\\rho(t)=\\sqrt{x(t)^2+y(t)^2}')+formula('\\varphi(t)=\\operatorname{atan2}(y(t),x(t))')+'<p class="small">方位角按象限换算到 [0, 2π)。极点的方位角不唯一。</p>';
  html+='</div><div class="dialog-foot wrap">'+button('close','','返回','outline')+(record?.tree?button('convertImplicit','spline','查看消元曲线','outline'):'')+(pol?button('polarParam','route','化为参数方程','primary'):'')+'</div>';
  showDialog(pol?'极坐标与直角坐标':'参数方程与普通方程',html)
}
Object.assign(actions,{
  intoParam(){
    const o=compiled.curves[S.selected],y=swapSymbols(o.model.num,{x:'t'});
    intoParamPair('t',y,{t0:G.left,t1:G.right,t:clamp(extra.pinned?.x??1,G.left,G.right)})
  },
  polarView(){polarDialog(fromCartesianSource('plot'),'plot')},
  geoPolar(){polarDialog(geoImplicit(),'geo')},
  implicitPolarDialog(){polarDialog(fromCartesianSource('implicit'),'implicit')},
  geoParam(){
    const o=conicData(geoImplicit());
    if(!o)return toast(L('当前曲线无法直接转换','No direct conversion for this curve'));
    const pair=conicToPair(o);
    intoParamPair(...pair,['line','parabola'].includes(o.type)?{t0:-4,t1:4,t:1}:{t0:0,t1:TAU,t:.8})
  },
  implicitParam(){
    const o=conicData(fromCartesianSource('implicit'));
    if(!o)return toast('当前方程没有可直接使用的圆锥曲线参数式。');
    intoParamPair(...conicToPair(o),['line','parabola'].includes(o.type)?{t0:-8,t1:8,t:1}:{t0:0,t1:TAU,t:.8})
  },
  applyPolar(source){
    const tree=fromCartesianSource(source),single=conicToPolar(conicData(tree)),view={...S.view};
    if(single!=null){
      let raw=safeFormula(single,'q');if(!raw)return toast('表达式过长');
      gotoPlane('polar',{raw,t:.65,view});return
    }
    const raw=safeFormula(tree,'xy');
    if(!raw)return toast('表达式过长，请简化后重试。');
    gotoPlane('implicit',{raw,level:0,coordGrid:'both',view})
  },
  coordSteps:convertSteps,
  convertImplicit(){
    const record=getLocusCartesian(),raw=record?.tree&&safeFormula(record.tree,'xy');
    if(!raw)return toast('暂时无法化成单一隐式方程');
    gotoPlane('implicit',{raw,level:0,coordGrid:'xy',view:{...S.view},fromElimination:true});
    notice('这里显示消元方程的全部分支。原参数范围可能只覆盖其中一段。',5000)
  },
  polarParam(){intoParamPair(...polarPair(compiled.models[0].num),{t0:S.t0,t1:S.t1,t:S.t,trace:S.trace,tangent:S.tangent})},
  angleAt(value){const t=+value*PI;if(t<S.t0-1e-9||t>S.t1+1e-9)return toast('这个角度在当前范围之外');saveUndo();delete S.locPin;delete S.onMirror;S.t=clamp(t,S.t0,S.t1);updateRanges();requestDraw();persist()},
  cycleGrid(){
    saveUndo();const a=['xy','polar','both'];S.coordGrid=a[(a.indexOf(S.coordGrid)+1)%3];render()
  },
  toggleInset(){
    saveUndo();
    if(S.tool==='adjust'||S.tool==='line'){S.tool='pick';S.inset=true}
    else S.inset=!S.inset;
    render()
  }
});


function detectPlaneInput(raw,spec){
  if(S.mod!=='plot')return;
  let s=raw.trim().replace(/\$/g,'').replace(/＝/g,'=').replace(/\\[\[\]]/g,'').replace(/\\(?:left|right)\s*\\[{}]/g,'').replace(/\\(?:begin|end)\s*\{(?:cases|aligned|array|matrix)\}(?:\s*\{[lrc]+\})?/g,'').replace(/&/g,'').trim();
  const parts=s.replace(/\\\\(?:\[[^\]]*\])?/g,';').split(/(?:[;；\n]|[,，](?=\s*y\s*(?:\([^=]+\))?\s*=))+/).map(p=>p.trim().replace(/[,，;；]+$/,'')).filter(Boolean);
  const head=/^([xy])\s*(?:\(\s*(?:t|θ|\\theta|α|\\alpha)\s*\))?\s*=\s*(.+)$/i;
  if(parts.length===2&&parts.every(o=>head.test(o))){
    const values={};for(let part of parts){
      let m=part.match(head),raw=m[2].replace(/\\theta|θ|\\alpha|α/g,'t');
      compile(raw,'t'+params);values[m[1].toUpperCase()]=raw
    }
    if(!values.X||!values.Y)throw Error('请分别输入 x(t) 和 y(t)');
    return {type:'param2',...values,preview:formula('x(t)='+toTex(parseMath(values.X)))+formula('y(t)='+toTex(parseMath(values.Y)))}
  }
  if(S.type==='plot'&&piecesSource(raw))return;
  const p=s.match(/^(?:r|ρ|\\rho)\s*(?:\(\s*(?:q|θ|\\theta)\s*\))?\s*=\s*(.+)$/i);
  if(p){
    const math=compile(p[1],'q'+params);
    return {type:'polar',raw:p[1],includePole:false,mirror:false,preview:formula('r(\\theta)='+smartTex(math.ast,'q'))}
  }
  const radial=solvePolarInput(s);if(radial)return radial;
  if(S.type==='param2'&&head.test(s)){
    let m=s.match(head),key=m[1].toUpperCase(),val=m[2].replace(/\\theta|θ|\\alpha|α/g,'t');
    let a=compile(val,'t'+params);
    return {type:'param2',[key]:val,preview:formula(key.toLowerCase()+'(t)='+a.tex)}
  }
  const impl=implicitInput(s);
  if(impl)return {type:'implicit',raw:impl.raw,preview:formula(impl.tex)}
}
function applyPlaneInput(obj){
  let {type,preview,...data}=obj;
  if(type===S.type&&isLocus()){
    for(const key of Object.keys(data))dropTuning(key);
    Object.assign(S,data);delete S.pick;if(type==='implicit')S.level=0;
    if(type==='param2'&&data.X&&data.Y){S.part='X';S.component=false}
  }else{
    rememberPlane();
    S=Object.assign(fromExample('plot',examples.plot.findIndex(e=>e.type===type)),data,{custom:true});
    if(type==='polar')S.t=PI/6;
  }
}
function dropTuning(key){
  let m=compiled.models?.find(v=>v.key===key);if(!m)return;
  const bits=m.path.split('.'),last=bits.pop(),owner=bits.reduce((o,k)=>o?.[k],S);
  if(owner)delete owner[last];S.part=key;
  if(S.type==='implicit')delete S.ecc;
  if(S.type==='polar'){S.poleX=0;S.poleY=0}
  if(isLocus()){delete S.onMirror;delete S.locPin}
}
function polarSpecial({original,shape,bind,withType}){
  if(!isOp(original,'/')||dependsOn(original[1],'q')||usesAny(original,params.replace('q','')))return;
  const u=angleLinear(original[2]),p=rawNum(original[1]);if(!u||!finite(p)||!p)return;
  const [c,a,b]=u;
  if(!a&&!b)return;
  if(c){
    const phase=Math.atan2(b/c,a/c);
    withType('focus','焦点极坐标式');
    let P=bind('semi','半通径',p/c,'scale','p'),E=bind('ecc','离心率',Math.hypot(a,b)/abs(c),'nonneg','e');
    const angle=bind('azimuth','对称轴方向',phase,'angle','φ');
    return ['/',P,['+',1,['*',E,['cos',['-','q',angle]]]]]
  }
  withType('polarLine','极坐标直线');
  const len=Math.hypot(a,b),d=bind('dist','有向距离',p/len,'scale','d'),φ=bind('azimuth','法向角',Math.atan2(b,a),'angle','φ');
  return ['/',d,['cos',['-','q',φ]]]
}
smartLimits.nonneg=[0,2,.01];
function trajectoryPanel(){
  const pol=S.type==='polar';
  const quick=[['0',0],['π/6',1/6],['π/4',.25],['π/2',.5],['π',1],['2π',2]].filter(([,k])=>k*PI>=S.t0-1e-9&&k*PI<=S.t1+1e-9);
  const ticks=quick.length>=2?row(quick.map(([t,k])=>button('angleAt:'+k,'',t,'snap')).join(''),'angle-ticks'):'';
  return slider('t',pol?'θ':'t',S.t0,S.t1,Math.max(1e-9,(S.t1-S.t0)/2000),pol?'极角 · 弧度':'轨迹参数')+
    (pol||S.t0===0&&abs(S.t1-TAU)<1e-9?ticks:'')+
    '<div id="livePoint" class="coord-card"></div>'+
    row(button('coordSteps','book-open',pol?'看转换推导':'消去参数','tiny-action')+(pol?button('polarParam','route','化为参数方程','tiny-action'):button('edit:X','braces','粘贴方程组','tiny-action')),'smart-links')+
    smartGroup('参数范围与轨迹','<div class="stack">'+pair(num('t0','起点'),num('t1','终点'))+check('trace','只画已经走过的部分')+check('tangent','显示动点处切线')+check('projection','显示坐标投影')+check('direction','显示前进方向')+'</div>',false,'',pretty(S.t0,2)+' → '+pretty(S.t1,2))
}
function livePoint(p){
  const el=$('livePoint');if(!el)return;
  if(!finite(p.x+p.y)){syncHTML(el,'当前参数处无定义，试着移动滑块。');return}
  const pol=S.type==='polar',origin=poleOrigin(),{rho,phi}=polarOf(p.x-origin.x,p.y-origin.y);
  const t=S.t;
  const lines=pol?
   '<div class="between"><b>极坐标</b><span>r = '+pretty(p.r,4)+'　θ = '+pretty(t*180/PI,2)+'°</span></div>'+
   '<div class="proj-pair"><div>x = '+(origin.x?'h + ':'')+'r cos θ<b>'+pretty(p.x,4)+'</b></div><div>y = '+(origin.y?'k + ':'')+'r sin θ<b>'+pretty(p.y,4)+'</b></div></div>':
   '<div class="between"><b>直角坐标</b><span>t = '+pretty(t,4)+'</span></div><div class="proj-pair"><div>x(t)<b>'+pretty(p.x,4)+'</b></div><div>y(t)<b>'+pretty(p.y,4)+'</b></div></div>';
  const move=pol&&p.r< -1e-10?'r 为负，点在极角射线的反向。':phi==null?'点在极点，方位角可以任取。':pol?'':'参数 t 决定点的位置，通常不等于方位角。';
  const extra=offsetPole()?'<div class="point-standard">'+L('极点','Pole')+' (h, k) = '+coordText(origin.x,origin.y,4)+'</div>':pol&&p.r>=-1e-10&&phi!==null?'':'<div class="point-standard">'+polarPointText(p)+'</div>';
  syncHTML(el,lines+liveExactPanel(p)+extra+(move?'<p>'+move+'</p>':''))
}


function coordinateGrid(){
  const kind=S.coordGrid||'xy';
  if(kind==='xy'||!prefs.grid){grid();return}
  const {u}=G,o=poleOrigin(),cx=G.x(o.x),cy=G.y(o.y),extent=Math.hypot(W,H),dist=Math.hypot(cx-W/2,cy-H/2),reach=extent+dist,step=nice(52/u);
  if(kind==='both'){g.save();g.globalAlpha=.46;grid();g.restore()}
  if(dist<extent*2){
    for(let r=step*u;r<reach;r+=step*u)circ(cx,cy,r,null,kind==='both'?'#d6e2f4':'#e0e7f1',1);
    for(let k=0;k<24;k++){
      let a=k*PI/12;path(cx,cy,cx+reach*Math.cos(a),cy-reach*Math.sin(a),k%2?'#e8eef7':'#d5e1f2',1)
    }
    if(prefs.labels){
      const labels=['0','π/6','π/3','π/2','2π/3','5π/6','π','7π/6','4π/3','3π/2','5π/3','11π/6'];
      const R=Math.min(W*.45,H*.44);
      if(R>110)for(const k of [1,2,4,5,7,8,10,11]){
        const x=cx+R*Math.cos(k*PI/6),y=cy-R*Math.sin(k*PI/6);
        if(x<24||x>W-26||y<76||y>H-28||x>W-72&&y>H-210)continue;
        rounded(x-22,y-9,44,18,5,'#ffffffbf');print(labels[k],x,y,'#798dae','italic 13px Georgia,serif','center')
      }
    }
  }
  let was=prefs.grid;prefs.grid=false;grid();prefs.grid=was
}
function projectionAt(p,pol){
  if(!finite(p.x+p.y))return;
  const {u}=G,o=pol?poleOrigin():{x:0,y:0},cx=G.x(o.x),cy=G.y(o.y),x=G.x(p.x),y=G.y(p.y);
  if(S.projection!==false){
    segment(p.x,o.y,p.x,p.y,colors[2],1.6,[5,5]);segment(o.x,p.y,p.x,p.y,colors[1],1.6,[5,5]);
    segment(o.x,o.y,p.x,o.y,colors[1],2.7);segment(o.x,o.y,o.x,p.y,colors[2],2.7);
    circ(x,cy,4,colors[1],'white',1.4);circ(cx,y,4,colors[2],'white',1.4);
    if(prefs.labels&&W>500){
      if(abs(x-cx)>26&&abs(y-cy)>22)chip(x,cy,(o.x?'x − h':'x')+schoolNumbers.measure(p,'x',o.x),colors[1],p.y>=0?'se':'ne');
      if(abs(y-cy)>26&&abs(x-cx)>22)chip(cx,y,(o.y?'y − k':'y')+schoolNumbers.measure(p,'y',o.y),colors[2],p.x>=0?'nw':'ne')
    }
  }
  if(!pol&&!S.projection)return;
  const r=Math.hypot(p.x-o.x,p.y-o.y),t=pol?S.t:Math.atan2(p.y,p.x);
  if(r<1e-10&&!pol)return;
  if(pol||S.coordGrid!=='xy'){
    const a=t%TAU,ray=Math.max(75,Math.min(Math.hypot(W,H),u*r+54)),radius=clamp(r*u*.28,26,58);
    const pt=(t,d)=>[cx+d*Math.cos(t),cy-d*Math.sin(t)];
    if(pol&&p.r<0){
      path(cx,cy,...pt(t,ray),colors[3],1.75,[5,6]);if(prefs.labels)chip(...pt(t,Math.min(ray,2.3*u)),'θ 方向',colors[3],'ne')
    }
    if(abs(a)>1e-5){
      g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,radius,0,-a,a>0);g.closePath();g.fillStyle='#9956ea16';g.fill();
      g.beginPath();g.arc(cx,cy,radius,0,-a,a>0);g.strokeStyle=colors[3];g.lineWidth=2;g.stroke();
      if(prefs.labels)print(pol?'θ':'φ',...pt(a/2,radius+13),colors[3],'italic 18px Georgia','center')
    }
    if(pol&&p.r>=0&&r*u<50)path(cx,cy,...pt(t,75),colors[3],1.6,[4,4]);
    if(r*u>1)path(cx,cy,x,y,pol&&p.r<0?colors[3]:colors[2],2.25);
    if(prefs.labels&&r*u>120)chip((cx+x)/2,(cy+y)/2,(pol?'r':'ρ')+decimalMeasure(pol?p.r:r,3),pol&&p.r<0?colors[3]:colors[2],'ne')
  }
}
function directionArrow(p,tx,ty){
  const d=Math.hypot(tx,ty);if(!finite(d)||d<1e-9||S.direction===false)return;
  const x=G.x(p.x),y=G.y(p.y),u=tx/d,v=-ty/d;
  if(!finite(x+y)||x<0||x>W||y<0||y>H)return;
  const end=[x+32*u,y+32*v];
  path(x,y,...end,colors[0],2.2);poly([[x+23*u+4*v,y+23*v-4*u],end,[x+23*u-4*v,y+23*v+4*u]],colors[0],2.3)
}
function insetBox(){
  if(!S.inset||W<250||H<230)return null;
  const w=Math.min(333,W*.52),h=Math.min(162,H*.32);
  return {x:W<500?9:20,y:H-h-(W<500?44:57),w,h}
}
function drawInset(p){
  const box=insetBox();cache.inset=box;if(!box)return;
  const {x,y,w,h}=box,pol=S.type==='polar',keys=pol?['r']:['x','y'],inks=pol?[colors[0]]:[colors[1],colors[2]];
  const a=x+15,b=x+w-15,top=y+33,bot=y+h-18;
  const range=S.t1-S.t0,xx=t=>a+(b-a)*(t-S.t0)/range;
  let hi=0;
  const data=cache.samples;
  if(cache.insetId!==cache.id){
    const vals=data.flatMap(p=>keys.map(k=>abs(p[k]))).filter(finite).sort((a,b)=>a-b);
    cache.insetHigh=Math.max(1e-8,Math.min(vals.at(-1)||1,3*(vals[Math.floor(vals.length*.92)]||1)));cache.insetId=cache.id
  }
  hi=cache.insetHigh;
  const yy=v=>(bot+top)/2-.45*(bot-top)*v/hi;
  g.save();g.shadowColor='#2538651a';g.shadowBlur=13;g.shadowOffsetY=3;rounded(x,y,w,h,12,'#fffffff7','#dce5f2');g.restore();
  print(pol?'θ 与极径 r':'t 与两个坐标',a,y+17,'#33476e','600 12px "Microsoft YaHei",sans-serif');
  if(w>226)print('拖动查看',b,y+17,'#7183a0','12px "Microsoft YaHei",sans-serif','right');
  path(a,yy(0),b,yy(0),'#cbd7e7',1.1);
  for(let j=0;j<5;j++)path(a+j*(b-a)/4,top,a+j*(b-a)/4,bot,'#e7eef9');
  const tx=xx(S.t);
  g.save();g.beginPath();g.rect(a-4,top,b-a+8,bot-top);g.clip();
  for(let i=0;i<keys.length;i++){
    const k=keys[i],col=inks[i];let line=[],prev=NaN;
    for(let j=0;j<data.length;j+=3){
      const q=data[j],v=yy(q[k]);if(abs(v-prev)>h*.7)line.push(null);line.push([xx(q.t),v]);prev=v
    }
    poly(line,col,1.9)
  }
  path(tx,top,tx,bot,'#647a99',1.35,[3,3]);
  for(let j=0;j<keys.length;j++)circ(tx,yy(p[keys[j]]),4.7,inks[j],'white',1.7);
  g.restore();
  print(pretty(S.t0,2),a,bot+6,'#637695','11px Segoe UI');
  print(pretty(S.t1,2),b,bot+6,'#637695','11px Segoe UI','right');
  print((pol?'θ':'t')+' = '+pretty(S.t,3),(a+b)/2,bot+6,colors[0],'12px Segoe UI','center')
}
function inInset(p){
  const r=cache.inset;
  return r&&p.px>=r.x&&p.px<=r.x+r.w&&p.py>=r.y&&p.py<=r.y+r.h
}
function traceInset(p){
  const {x,w}=cache.inset;S.t=locusTimeStop(S.t0+(S.t1-S.t0)*clamp((p.px-x-15)/(w-30),0,1),w-30,p,'inset');delete S.locPin;delete S.onMirror;updateRanges();requestDraw()
}


function solvePolarInput(s){
  const m=s.match(/^(.+?)(?<![<>=!])=(?!=)(.+)$/);
  if(!m||!/(?:θ|\\theta|\bq\b)/i.test(s))return;
  if(/^\s*(?:θ|\\theta|q)\s*$/i.test(m[1])){
    const t=parseValue(m[2]),xy=unitVector(t).map(n=>affTerm('t',niceZero(rawNum(n))));
    return {type:'param2',X:toTex(xy[0]),Y:toTex(xy[1]),t0:0,t1:8,t:2,coordGrid:'both',preview:formula('\\theta='+radTex(t))+'<div class="small">固定极角得到一条射线。用非负参数 t 表示极径。</div>'}
  }
  if(!/(?:ρ|\\rho|(?:^|[^a-z])r(?![a-z]))/i.test(s))return;
  const left=compile(m[1],params),right=compile(m[2],params),tree=['-',left.ast,right.ast];
  let coeff=polynomial(tree,'r',2);
  if(!coeff||coeff.length<2)throw Error('请先解出极径，输入 r = f(θ) 或一组参数方程。');
  let [c,b,a]=coeff.map(tidyTree),solved,note='',includePole=false,mirror=false;
  if(a===undefined||a===0){
    if(c===0){
      const u=angleLinear(b);
      if(u&&!u[0]&&(u[1]||u[2])){
        const eq=sumTerm(affTerm('x',u[1]),affTerm('y',u[2]));
        return {type:'implicit',raw:toTex(eq),coordGrid:'both',level:0,preview:formula(toTex(eq)+'=0')+'<div class="small">这条直线经过极点，用隐式形式保留整条直线。</div>'}
      }
      throw Error('极径为零或极角受限，请改用参数方程。')
    }
    solved=fracTerm(negTerm(c),b);
    note='先解出 r。分母为零的方向需要回原式检查。'
  }else if(c===0){
    solved=fracTerm(negTerm(b),a);includePole=true;
    note='提取公因式 r，保留极点和另一支。'
  }else if(b===0){
    solved=['sqrt',fracTerm(negTerm(c),a)];mirror=true;
    note='分别画出正、负平方根。滑块追踪正平方根，浅色为关于极点对称的另一支。'
  }else throw Error('这是一条关于 r 的二次方程。请先解出你要观察的一支，输入 r = f(θ)。');
  solved=tidyTree(solved);
  const raw=safeFormula(solved,params);if(!raw)throw Error('转换后公式过长，请先化简。');
  return {type:'polar',raw,includePole,mirror,preview:formula('r='+(mirror?'\\pm ':'')+smartTex(solved,'q'))+'<div class="small">'+note+'</div>'}
}
