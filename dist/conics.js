'use strict';
// 统一维护半轴与离心率。椭圆允许长轴在任一方向。
function ellipseE(a,b,hyp=false){
  return hyp?Math.hypot(a,b)/a:Math.sqrt(Math.max(0,1-(Math.min(a,b)/Math.max(a,b))**2))
}
function axisControl(){
  if(S.type==='param2'&&!S.component){const pair=pairedAxes();if(pair&&!pair.same)return pair}
  if(S.mod==='geo'&&!S.pivot&&!S.threeCircles&&['ellipse','hyperbola'].includes(S.type))return {a:'a',b:'b',hyp:S.type==='hyperbola',e:'ecc'};
  if(S.type==='implicit'){
    const m=compiled.models?.[0];
    if(m?.conic&&['ellipse','hyperbola'].includes(m.conic.type))return {a:m.roles.axisA.loc,b:m.roles.axisB.loc,e:'ecc',hyp:m.conic.type==='hyperbola'}
  }
}
function updateEcc(){
  const o=axisControl();if(!o)return;
  const a=get(o.a),b=get(o.b);if(a!==b)S.majorB=b>a;
  S.ecc=ellipseE(a,b,o.hyp)
}
function validateControls(key,v){
  if(key==='lhX'&&inLH()){
    if(S.lh==='custom'){
      if(!lhValidX(S.lh,v))throw Error(L('取样值的绝对值不能超过一千万','Sample magnitude cannot exceed ten million'));
      if(v!==lhBoundSample(v,lhProblem().at))throw Error(L('请在选定的一侧取样','Sample on the selected side'))
    }else if(!lhValidX(S.lh,v))throw Error(S.lh==='loop'?L('请输入 0.2 到 8 之间的数','Use a value from 0.2 to 8'):L('请输入 −3 到 3 之间的数','Use a value from −3 to 3'))
  }
  if(gbEnabled())gbValidateControl(key,v);
  const o=axisControl();
  if(key==='ecc'&&o){
    if(o.hyp?v<=1||v>100:v<0||v>=1)throw Error(o.hyp?'双曲线离心率须大于 1，本工具上限为 100':'椭圆离心率须满足 0 ≤ e < 1')
  }
  if(S.type==='param2'&&!S.component&&pairedAxes()&&[pairedAxes().a,pairedAxes().b].includes(key)&&v<=0)throw Error('半轴长度须大于零');
  if(key==='tune.axisA'||key==='tune.axisB'||key==='tune.radius'||key==='tune.focal'){
    if(v<=0)throw Error('长度须大于 0')
  }
}
function changeControl(key,v){
  const o=axisControl();v=rangeGuard(key,v);
  if(key==='lhX'&&inLH()&&S.lh==='custom')v=lhBoundSample(v,lhProblem().at);
  if(key==='ecc'&&o){
    const a=get(o.a),b=get(o.b),e=clamp(v,o.hyp?1.000001:0,o.hyp?100:.999999);
    if(o.hyp)set(o.b,a*Math.sqrt(e*e-1));
    else if(S.majorB)set(o.a,b*Math.sqrt(1-e*e));
    else set(o.b,a*Math.sqrt(1-e*e));
    updateEcc()
  }else{
    set(key,v);
    if(o&&(key===o.a||key===o.b))updateEcc()
  }
  if(key==='lhX'&&inLH())lhKeepInView();
  if(gbEnabled())gbControlChange(key);
  if(S.type==='implicit')delete S.pick;
  if(isLocus()){delete S.locPin;if(key==='t')delete S.onMirror}
  if(S.type==='plot'&&key.startsWith('lines.'))extra.pinned=null;
  if(S.type==='plot'&&key.startsWith('p.'))for(let c of S.curves)if(!c.local&&!c.locked)c.values=true
}
function eccentricityPanel(hyp){
  const rule=hyp?'e=\\sqrt{1+(b/a)^2}':'e=\\sqrt{1-\\frac{\\min(a,b)^2}{\\max(a,b)^2}}';
  return slider('ecc','e',hyp?1.01:0,hyp?3:.99,.01,'离心率')+
    smartGroup('离心率如何改变形状？',formula(rule)+'<p class="small">'+(hyp?'固定实半轴 a，增大 e 会增大虚半轴 b，渐近线变陡。':'固定较长的半轴，e 越大，短轴越短。e 为 0 时两半轴相等，得到圆。')+'</p>')
}
function geoShapePanel(o){
  const {par,circ,hyp}=o,locked=!!S.geoLock;
  return '<div class="geo-group" id="geoShape">'+section('曲线参数',row('<span class="model-badge" style="--series:'+colors[0]+'">'+variations.geo[S.type]+'</span>'+ib('lockGeo',locked?'lock-keyhole':'lock-keyhole-open',locked?'解锁曲线':'固定曲线',locked?'blue':'')))+
    '<button class="full geo-formula" data-act="pickGeo:shape" id="geoEq" title="调整曲线"></button>'+
    '<fieldset class="smart-block" '+(locked?'disabled':'')+'><div class="sliders smart-sliders">'+
    slider('a',circ?'R':par?'p':'a',.2,6,.05,par?'顶点到焦点的距离':circ?'半径':hyp?'实半轴':'横向半轴')+
    (par||circ?'':slider('b','b',.2,6,.05,hyp?'虚半轴':'纵向半轴'))+
    (par||circ?'':eccentricityPanel(hyp))+'</div>'+
    smartGroup(par?'平移顶点':'平移中心','<div class="sliders smart-sliders">'+slider('h','h',-5,5,.05,'水平平移')+slider('k','k',-5,5,.05,'竖直平移')+'</div>',!!(S.h||S.k),'moves','左加右减 · 上加下减')+'</fieldset>'+
    (par||circ?'<div class="math-tip" id="geoMetrics"></div>':'')+
    (locked?'<p class="small">曲线已固定，仍可作切线和调节直线。</p>':'')+
    check('focus',hyp?'显示焦点与渐近线':par?'显示焦点与准线':circ?'显示圆心':'显示焦点')+
    row(button('geoParam','route','参数方程','tiny-action')+button('geoPolar','radar','极坐标表示','tiny-action'),'smart-links')+'</div>'
}
function geoToggle(){
  return check('showLine','显示直线',S.showLine!==false)
}
function geoLinePanel(){
  if(S.showLine===false)return '<div class="geo-group" id="geoInspector">'+geoToggle()+'</div>';
  return '<div class="geo-group" id="geoInspector">'+section(geoToggle(),check('vertical','竖直线'))+'<button class="geo-formula full" data-act="pickGeo:line" id="geoLine" title="调整直线"></button><div class="sliders smart-sliders">'+
    (S.vertical?'':slider('m','m',-4,4,.05,'斜率'))+slider('c','c',-6,6,.05,S.vertical?'横坐标':'纵截距')+'</div></div>'
}
function markGeo(o){
  const {a,b,h,k}=S;
  if(o.par||o.circ){
    const el=$('geoMetrics');
    if(el)el.textContent=o.par?'离心率 1　焦点 '+coordText(h+a,k)+'　准线 x = '+pretty(h-a):'离心率 0　周长 ≈ '+pretty(TAU*a)+'　面积 ≈ '+pretty(PI*a*a)
  }
  if(S.tool!=='shift'||S.geoLock||S.pivot||S.threeCircles)return;
  segment(h,k,h+a,k,colors[0],1.65,[5,4]);
  if(!o.circ&&!o.par){
    segment(h,k,h,k+b,colors[3],1.65,[5,4]);
    grabDot(h,k+b,colors[3],'b = '+pretty(b),'geoB','nw')
  }
  grabDot(h+a,k,colors[0],(o.par?'焦距参数':o.circ?'半径':'a =')+' '+pretty(a),'geoA','ne');
  grabDot(h,k,colors[2],o.par?'顶点':'中心','center','sw')
}
function focusGeo(kind){
  if(S.pivot||S.threeCircles||kind==='line'&&S.showLine===false)return;
  stopMotion();S.geometryPart=kind;
  if(S.tool!=='pan')S.tool=kind==='line'?'line':S.geoLock?'pan':'shift';
  paintPanel();requestDraw();persist();revealPanel(kind==='line'?'geoInspector':'geoShape')
}
function geoSelect(p){
  if(S.tool==='tangent'){saveUndo();setGeoTangent(p);S.geometryPart='line';render();flashMath('geoLine',p);return}
  if(S.pivot||S.threeCircles)return;
  const pos=closestConic(p);if(!pos)return;
  const a=Math.hypot(pos[0]-p.x,pos[1]-p.y),b=S.showLine===false?Infinity:S.vertical?abs(p.x-S.c):abs(p.y-S.m*p.x-S.c)/Math.hypot(1,S.m);
  if(Math.min(a,b)*G.u<17){focusGeo(a<=b?'shape':'line');beginTag(a<=b?'geoShape':'geoLine',p)}
}
Object.assign(actions,{
  pickGeo:focusGeo,
  geoVisibility(){stopMotion();saveUndo();applyLineVisibility(S.showLine===false);render()},
  lockGeo(){saveUndo();S.geoLock=!S.geoLock;if(S.geoLock&&S.tool==='shift')S.tool='pan';render()},
  geoShift(){
    if(S.geoLock)return toast('请先解锁曲线');
    S.tool='shift';focusGeo('shape');notice('拖动半轴端点改变形状，拖动绿色点平移。',3200)
  }
});


// 读取二次型、旋转主轴并配方。系数含自由字母时保留字母滑块。
function conicData(tree){
  if(usesAny(tree,params))return;
  const px=polynomial(tree,'x',2);if(!px)return;
  const tab=px.map(t=>polynomial(t,'y',2)?.map(rawNum));
  if(tab.some((row,i)=>!row||row.some((v,j)=>!finite(v)||i+j>2&&v!==0)))return;
  const coeff=(i,j)=>tab[i]?.[j]||0;
  const [A,B,C,D,E,F]=[coeff(2,0),coeff(1,1),coeff(0,2),coeff(1,0),coeff(0,1),coeff(0,0)];
  const norm=Math.max(abs(A),abs(B),abs(C)),tol=norm*1e-12;
  if(!norm){
    if(!D&&!E)return;
    return {type:'line',slope:E?-D/E:0,intercept:-F/(E||D),vertical:!E,factor:E||D}
  }
  let t=abs(B)>tol?.5*Math.atan2(B,A-C):0;
  function rotate(){
    const c=niceZero(Math.cos(t)),s=niceZero(Math.sin(t));
    return {u:A*c*c+B*c*s+C*s*s,v:A*s*s-B*c*s+C*c*c,d:D*c+E*s,e:-D*s+E*c,c,s}
  }
  let r=rotate();
  if(abs(r.u)<tol||abs(r.v)<tol){
    if(abs(r.v)<tol){t+=PI/2;r=rotate()}
    if(abs(r.d)<tol||abs(r.v)<tol)return;
    if(r.d/r.v>0){t+=PI;r=rotate()}
    const {d,e,c,s,v}=r,y=-e/(2*v),x=(v*y*y-F)/d;
    return {type:'parabola',t,c,s,a:-d/(4*v),h:c*x-s*y,k:s*x+c*y,factor:v}
  }
  let scale=-F+r.d*r.d/(4*r.u)+r.e*r.e/(4*r.v);
  if(!finite(scale)||scale===0)return;
  if(r.u/scale<0){t+=PI/2;r=rotate()}
  const {u,v,c,s,d,e}=r;
  if(u/scale<=0)return;
  const x=-d/(2*u),y=-e/(2*v);
  const a=Math.sqrt(scale/u),b=Math.sqrt(abs(scale/v));
  const type=v/scale<0?'hyperbola':abs(a-b)<1e-10*Math.max(a,b)?'circle':'ellipse';
  return {type,t,c,s,a,b,h:niceZero(c*x-s*y),k:niceZero(s*x+c*y),factor:scale}
}
function implicitSpecial({original,bind,shape,withType,variable}){
  const o=symbolicAxes(original,shape)||conicData(original);
  if(!o||!o.named&&(!finite(o.factor)||o.factor===0||Object.values(o).some(n=>typeof n==='number'&&(!finite(n)||abs(n)>1e7))))return;
  shape.conic=o;shape.opt.noMove=true;
  const {type,c,s,h,k}=o;
  withType('conic',type==='line'?o.vertical?'竖直线':'直线':variations.geo[type]);
  if(type==='line'){
    const slope=bind('slope',o.vertical?L('横向变化率 dx/dy','Rate dx/dy'):'斜率',o.vertical?0:o.slope);
    const b=bind('intercept',o.vertical?L('横截距','x-intercept'):'纵截距',o.intercept);
    return mulTerm(o.factor,['-',o.vertical?'x':'y',variable(o.vertical?'y':'x',slope,b)])
  }
  const circle=type==='circle',par=type==='parabola';
  const A=bind(circle?'radius':par?'focal':'axisA',circle?'圆的半径':par?'顶点到焦点的距离':type==='hyperbola'?'实半轴':'第一半轴',o.a,'length',circle?'R':par?'p':'a');
  const B=par||circle?A:bind('axisB',type==='hyperbola'?'虚半轴':'第二半轴',o.b,'length','b');
  const H=bind('cx',par?'顶点横坐标':'中心横坐标',h,'move','h','moves'),K=bind('cy',par?'顶点纵坐标':'中心纵坐标',k,'move','k','moves');
  shape.opt.shiftLabel=par?'平移顶点':'平移中心';shape.opt.hint='中心或顶点取 (h, k)。括号内分别减去 h 和 k。';
  const x=['-','x',H],y=['-','y',K];
  const u=c===0?mulTerm(s,y):s===0?mulTerm(c,x):sumTerm(mulTerm(c,x),mulTerm(s,y));
  const v=c===0?mulTerm(-s,x):s===0?mulTerm(c,y):sumTerm(mulTerm(-s,x),mulTerm(c,y));
  if(circle&&o.named&&Array.isArray(o.factor))return ['-',sumTerm(square(u),square(v)),square(A)];
  if(par)return mulTerm(o.factor,['-',['^',v,2],mulTerm(mulTerm(4,A),u)]);
  const x2=['^',u,2],y2=['^',v,2];
  return mulTerm(o.factor,['-',[type==='hyperbola'?'-':'+',['/',x2,['^',A,2]],['/',y2,['^',B,2]]],1])
}
function extraConicFields(m){
  const type=m.conic?.type;
  if(type==='ellipse'||type==='hyperbola')return eccentricityPanel(type==='hyperbola');
  if(type==='parabola'||type==='circle')return '<div class="math-tip">离心率恒为 '+(type==='circle'?'0。':'1。')+'</div>';
  return ''
}


function pairedAxes(){
  if(S.type!=='param2'||S.exam||compiled.models?.length!==2)return;
  const [x,y]=compiled.models;
  if([x,y].some(m=>m.roles.stretch&&m.val('stretch')!==1))return;
  if(![x,y].every(m=>['cos','sin'].includes(m.wave)&&m.roles.amp&&m.roles.phase&&m.roles.freq&&m.val('amp')>0&&m.roles.amp.signed===1))return;
  const freq=x.val('freq');if(abs(freq)<1e-10||abs(abs(freq)-abs(y.val('freq')))>1e-10)return;
  const phase=m=>Math.sign(m.val('freq'))*(m.val('phase')-m.val('freq')*m.val('dx')-(m.wave==='sin'?PI/2:0));
  if(abs(Math.cos(phase(x)-phase(y)))>1e-10)return;
  const a=x.roles.amp.loc,b=y.roles.amp.loc;
  if([x,y].some(m=>m.all.some(d=>d.id!=='amp'&&(d.loc===a||d.loc===b))))return;
  return {a,b,hyp:false,e:'ecc',same:a===b}
}
function preparePair(){
  const o=pairedAxes();if(!o)return;
  S.component??=false;
  updateEcc()
}
function jointPanel(){
  const o=pairedAxes();
  if(!o||S.component||S.frozen)return modelPanel(false,3);
  const [m,n]=compiled.models;
  const f=(d,sym,label)=>smartSlider({...d,sym:d.letter||sym,label,range:'positive'});
  const tools=ib('modelLock','lock-keyhole-open','固定轨迹','',16)+ib('pairReset','rotate-ccw','重置整条轨迹','',16);
  return '<div id="inspector" class="smart-block">'+smartHeader(o.same?'圆':'椭圆与圆',colors[0],tools)+
    '<div class="sliders smart-sliders">'+(o.same?f(m.roles.amp,'R','半径'):f(m.roles.amp,'a','水平半轴')+f(n.roles.amp,'b','竖直半轴')+eccentricityPanel(false))+'</div>'+
    smartGroup('平移整条轨迹','<div class="sliders smart-sliders">'+smartSlider(m.roles.dy)+smartSlider(n.roles.dy)+'</div>',!!(m.val('dy')||n.val('dy')),'moves','右正左负 · 上正下负')+
    row(button('modelSelect:X','sliders-horizontal','调节 x(t)','tiny-action')+button('modelSelect:Y','sliders-horizontal','调节 y(t)','tiny-action'),'smart-links')+'</div>'
}
actions.pairReset=()=>{saveUndo();compiled.models.forEach(resetModel);render()};
actions.combinePair=()=>{
  if(!pairedAxes())return toast('两个分量须同频并相差四分之一周期。');
  S.component=false;render();revealPanel('inspector')
};


function implicitAxes(){
  const m=compiled.model,o=m?.conic;if(!o||o.type==='line'||S.frozen||S.level!==0)return;
  const A=m.roles.axisA||m.roles.radius||m.roles.focal,B=m.roles.axisB;
  const h=m.val('cx'),k=m.val('cy'),a=get(A.loc),b=B&&get(B.loc);
  return {h,k,a,b,A,B,c:o.c,s:o.s,type:o.type}
}
function drawImplicitHandles(){
  const data=implicitAxes();if(!data||S.tool!=='adjust')return;
  const {h,k,a,b,B,c,s,type}=data;
  const x=h+c*a,y=k+s*a;
  segment(h,k,x,y,colors[0],1.7,[6,5]);
  if(B){
    segment(h,k,h-s*b,k+c*b,colors[3],1.7,[6,5]);
    grabDot(h-s*b,k+c*b,colors[3],'b = '+pretty(b),'impB','nw')
  }
  grabDot(x,y,colors[0],(type==='parabola'?'焦距参数':type==='circle'?'半径':'a =')+' '+pretty(a),'impA','ne');
  grabDot(h,k,colors[2],type==='parabola'?'顶点':'中心','impCenter','sw')
}
function normalizedConicTex(m){
  const o=m?.conic;if(!o||S.type!=='implicit'||S.level!==0)return;
  if(o.type==='line')return (o.vertical?'x=':'y=')+lineTex(m.val('slope'),m.val('intercept'),o.vertical?'y':'x');
  if(abs(o.s*o.c)>1e-10)return;
  const c=m.val('cx'),d=m.val('cy'),x=sumTerm('x',-c),y=sumTerm('y',-d),u=o.c?mulTerm(o.c,x):mulTerm(o.s,y),v=o.c?y:x;
  const xp=square(o.c?x:y),yp=square(v);
  if(o.type==='parabola')return toTex(yp)+'='+toTex(mulTerm(4*m.val('focal'),u));
  if(o.type==='circle')return toTex(sumTerm(xp,yp))+'='+texNum(m.val('radius')**2,7);
  return toTex([o.type==='hyperbola'?'-':'+',fracTerm(xp,m.val('axisA')**2),fracTerm(yp,m.val('axisB')**2)])+'=1'
}


// 字母半轴必须保留原来的变量，按标准式识别，避免把任意含参二次型误认成固定方向。
function symbolicAxes(n,shape){
  if(!isOp(n,'-')||!shape.letters.length)return;
  const lhs=n[1],rhs=n[2];
  if(!isOp(lhs,'+','-'))return;
  const named=x=>typeof x==='string'&&shape.letters.includes(x);
  function length(t){
    if(isOp(t,'^')&&t[2]===2&&named(t[1]))return t[1];
    let v=rawNum(t);
    if(finite(v)&&v>0)return Math.sqrt(v)
  }
  function axis(t){
    const denom=isOp(t,'/')?t[2]:1,sq=isOp(t,'/')?t[1]:t;
    if(!isOp(sq,'^')||sq[2]!==2)return;
    const x=dependsOn(sq[1],'x')?'x':'y',axis=polynomial(sq[1],x,1);
    if(axis?.length!==2||axis[1]!==1)return;
    const delta=negTerm(axis[0]),a=length(denom);
    if(!named(delta)&&!(isOp(delta,'neg')&&named(delta[1]))&&!finite(rawNum(delta)))return;
    if(a==null)return;
    return {x,a,center:delta}
  }
  let one=axis(lhs[1]),two=axis(lhs[2]);
  if(!one||!two||one.x===two.x)return;
  const hyp=lhs[0]==='-';
  if(!hyp&&one.x==='y')[one,two]=[two,one];
  let type=hyp?'hyperbola':'ellipse',a=one.a,b=two.a,factor=1;
  const h=one.x==='x'?one.center:two.center,k=one.x==='x'?two.center:one.center;
  if(!hyp&&a===1&&b===1){
    a=b=length(rhs);if(a==null)return;
    type='circle';factor=square(a)
  }else{
    if(rawNum(rhs)!==1)return;
    if(a===b){if(hyp)return;type='circle'}
  }
  const seen=new Set();
  for(const [v,init] of [[a,type==='circle'?3:4],[b,2.5],[h,0],[k,0]]){
    const key=isOp(v,'neg')?v[1]:v;if(!named(key)||seen.has(key))continue;
    if(shape.opt.defaultLog?.has(key))shape.env[key]=init;
    seen.add(key)
  }
  if([a,b].some(v=>named(v)&&shape.env[v]<=0))return;
  const turn=one.x==='y';
  return {type,a,b,h,k,c:turn?0:1,s:turn?1:0,factor,named:true}
}
