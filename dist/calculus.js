'use strict';
function conic(){
  const {a,b,type,h,k,m,c,vertical}=S;
  let par=type==='parabola',circ=type==='circle',hyp=type==='hyperbola',r=circ?a:b;
  let A=par?0:1/(a*a),B=par?1:(hyp?-1:1)/(r*r),C=par?-4*a:0,D=par?0:-1;
  const delta=vertical?c-h:m*h+c-k;
  const U=vertical?B:A+B*m*m,V=vertical?0:2*B*m*delta+C,J=vertical?A*delta*delta+C*delta+D:B*delta*delta+D;
  let disc=V*V-4*U*J,tol=1e-10*Math.max(1e-12,V*V,abs(4*U*J)),res=[],kind='';
  if(abs(U)<1e-12){if(abs(V)>1e-12){res=[-J/V];kind='一个交点（一次方程）'}else kind='没有交点'}
  else if(abs(disc)<=tol){res=[-V/(2*U)];kind='相切'}
  else if(disc>0){res=[(-V-Math.sqrt(disc))/(2*U),(-V+Math.sqrt(disc))/(2*U)];kind='相交'}
  else kind='相离';
  const xy=res.map(t=>vertical?{x:c,y:k+t}:{x:h+t,y:m*(h+t)+c});
  let fs=[];
  const focal=par?a:hyp?Math.hypot(a,b):Math.sqrt(abs(a*a-r*r));
  if(par)fs=[[h+a,k]];else if(circ||!focal)fs=[[h,k]];
  else if(a>=b||hyp)fs=[[h-focal,k],[h+focal,k]];else fs=[[h,k-focal],[h,k+focal]];
  let X=h?'(x'+signed(-h)+')':'x',Y=k?'(y'+signed(-k)+')':'y';
  const tex=par?Y+'^2='+fmt(4*a)+X:circ?X+'^2+'+Y+'^2='+fmt(a*a):
    '\\frac{'+X+'^2}{'+fmt(a*a)+'}'+(hyp?'-':'+')+'\\frac{'+Y+'^2}{'+fmt(r*r)+'}=1';
  return {A,B,C,U,V,J,disc,xy,kind,fs,tex,par,hyp,circ,r}
}
function applyLineVisibility(show){
  S.showLine=show;
  if(!show){
    if(['line','tangent'].includes(S.tool)){S.lastLineTool=S.tool;S.tool='pan'}
    S.geometryPart='shape'
  }else if(S.tool==='pan'&&S.lastLineTool==='line')S.tool='line';
  if(show)delete S.lastLineTool
}
function geoPanel(){
  if(S.threeCircles)return geoToggle()+(S.showLine===false?'':threeCirclePanel());
  const {par,circ}=conic();
  if(S.pivot&&S.showLine===false)return '<div id="geoEq"></div>'+geoToggle();
  if(S.pivot)return '<div id="geoEq"></div>'+geoToggle()+section('过定点 P 的直线',check('vertical','竖直线'))+'<div id="geoLine"></div>'+
    (S.vertical?'':slider('m','m',-9,4,.01,'斜率'))+
    (S.triangle?check('altitude','显示高与等面积平行线'):'');
  const shape=geoShapePanel(conic()),line=geoLinePanel();
  return S.geometryPart==='line'?line+shape:shape+line
}
function geoPath(o){
  const {a,h,k}=S, {par,hyp,r}=o;
  if(par)return [t=>[h+t*t/(4*a),k+t]];
  if(hyp)return [-1,1].map(sign=>t=>[h+sign*a*Math.sqrt(1+t*t/(r*r)),k+t]);
  return [t=>[h+a*Math.cos(t),k+r*Math.sin(t)]]
}
function closestConic(p){
  let best=Infinity,v=null;
  for(let f of cache.paths){
    let [l,r]=cache.interval,step=(r-l)/500;
    let sq=t=>{let [x,y]=f(t);return (x-p.x)**2+(y-p.y)**2};
    let seek=l,val=Infinity;
    for(let i=0;i<=500;i++){let t=l+i*step,d=sq(t);if(d<val){val=d;seek=t}}
    let u=seek-step,z=seek+step;
    for(let k=0;k<52;k++){let a=(2*u+z)/3,b=(2*z+u)/3;if(sq(a)<sq(b))z=b;else u=a}
    let d=sq((u+z)/2);if(d<best){best=d;v=f((u+z)/2)}
  }return v
}
function setGeoTangent(p){
  const o=conic(),picked=inspectGeo(p,o,true,drag?.read);
  if(!picked)return;
  if(drag)drag.read=picked;
  const {x,y}=picked,fy=2*o.B*(y-S.k),fx=2*o.A*(x-S.h)+o.C;
  S.vertical=abs(fy)<1e-7;S.m=S.vertical?0:-fx/fy;S.c=S.vertical?x:y-S.m*x;
  updateRanges()
}
function geoDraw(){
  const visible=S.showLine!==false;
  const adjust=tool('tool:line','line',S.pivot?'绕定点转动':'调直线',S.tool==='line');
  setToolbar(toolbar(tool('tool:pan','hand','移动',S.tool==='pan')+
    tool('geoVisibility',visible?'eye-off':'eye',visible?'隐藏直线':'显示直线',false,visible?'隐藏直线、交点与相关辅助线':'恢复之前的直线与交点')+
    (visible?adjust:'')+(S.threeCircles||S.pivot?'':(visible?tool('tool:tangent','tangent','作切线',S.tool==='tangent'):'')+rule+tool('geoShift','adjust','调曲线',S.tool==='shift'))+snapTool()));
  viewport(14,10);grid();
  const o=conic(),{a,h,k,m,c,vertical}=S;
  cache.paths=geoPath(o);
  let [l,r]=cache.interval=o.par||o.hyp?[G.bottom-S.k-1,G.top-S.k+1]:[0,TAU];
  if(visible&&S.tool==='line'){
    let pts;
    if(vertical)pts=[{x:c,y:S.view.y-2},{x:c,y:S.view.y+2}];
    else{
      const j=(S.view.x+m*(S.view.y-c))/(1+m*m),delta=Math.min(5.2,.425*Math.min(W,H)/G.u)/Math.hypot(1,m);
      pts=[j-delta,j+delta].map(x=>({x,y:m*x+c}))
    }
    if(S.pivot)pts=[{x:S.pivot[0],y:S.pivot[1]},pts.slice().sort((a,b)=>Math.hypot(b.x-S.pivot[0],b.y-S.pivot[1])-Math.hypot(a.x-S.pivot[0],a.y-S.pivot[1]))[0]];
    if(drag?.key==='geoControl')pts=[drag.fixed,drag.last||drag.moving];
    cache.linePts=pts;
    pts.forEach(({x,y},i)=>{if(!S.pivot||i)occupied.push([G.x(x)-15,G.y(y)-15,G.x(x)+15,G.y(y)+15])})
  }
  if(S.threeCircles){renderChords();return}
  if(S.focus){
    if(o.par)straight(Infinity,h-a,'#788da8',1.6,[7,6]);
    if(o.hyp)for(const sign of [-1,1])straight(sign*S.b/a,k-sign*h*S.b/a,'#99a8c3',1.5,[6,6]);
    o.fs.forEach(([x,y],i)=>graphDot(x,y,colors[3],o.circ?'O':'F'+(o.fs.length===1?'':i+1),'s',true))
  }
  for(const f of cache.paths)poly(Array.from({length:901},(_,i)=>{let [x,y]=f(l+(r-l)*i/900);return [G.x(x),G.y(y)]}),colors[0],3.2);
  syncHTML($('geoEq'),result(formula(o.tex)));
  if(!visible){
    cache.features=[];cache.linePts=[];markGeo(o);
    if(S.pivot)graphDot(...S.pivot,colors[3],'P','se',true);
    if(S.triangle)graphDot(0,3,colors[2],'A','nw',true);
    if(S.exam==='h23-5')geoOverlay(o);
    setCursor(hover&&handleAt(hover.px,hover.py)?'move':'grab');
    setReadout('<p class="small">直线、交点和相关辅助线已隐藏。重新显示可保留原直线参数。</p>');
    return
  }
  straight(vertical?Infinity:m,c,colors[1],2.8);
  if(S.triangle)for(const p of o.xy)p.name=Math.hypot(p.x-3,p.y-1.5)<1e-6?'P':'B';
  cache.features=o.xy;
  geoOverlay(o);if(!S.triangle)o.xy.forEach(({x,y},i)=>graphDot(x,y,'#213451',(o.kind==='相切'?'T':i?'B':'A')+' '+pointCanvas({x,y},2),i?'ne':'sw'));
  if(S.tool==='line')cache.linePts.forEach(({x,y},i)=>{if(!S.pivot||i)grabDot(x,y,colors[1],'','geo'+i)});
  markGeo(o);
  setCursor(S.tool==='tangent'?'crosshair':hover&&handleAt(hover.px,hover.py)?'move':'grab');
  syncHTML($('geoLine'),'<div class="formula" style="color:#cb501c">'+K(vertical?'x='+texNum(c):'y='+lineTex(m,c))+'</div>');
  const delta=abs(o.U)<1e-12?'降为一次或常数方程':'判别式 Δ ≈ '+pretty(o.kind==='相切'?0:o.disc,5);
  let polyTex=texNum(o.U,5)+'t^2'+signed(o.V,5)+'t'+signed(o.J,5)+'=0';
  let proof='';
  if(S.triangle&&S.altitude){
    let B=o.xy.find(p=>p.name==='B'),height=B?abs(B.x+2*B.y-6)/Math.sqrt(5):0;
    proof=section('固定底边 AP')+fact('底边长度',pretty(1.5*Math.sqrt(5),4))+fact('B 到 AP 的距离',pretty(height,5))+
      fact('底 × 高 ÷ 2',pretty(height*.75*Math.sqrt(5),5))+result('绿虚线经过当前 B，与 AP 平行。面积为 9 时，B 应在下列任一条直线上。'+formula('y=-x/2-3 \\quad \\text{或} \\quad y=-x/2+9')+'紫虚线标出目标位置，缩小视图可查看另一条。')
  }
  setReadout(proof+section('位置关系','<b class="blue">'+o.kind+'</b>')+points(o.xy)+
    (o.xy.length===2?fact('弦长',pretty(Math.hypot(o.xy[0].x-o.xy[1].x,o.xy[0].y-o.xy[1].y),5)):'')+
    result('代入后，令 '+K(vertical?'t=y-k':'t=x-h')+formula(polyTex)+delta)+
    (S.pivot?'':'<p class="small">点击“作切线”，在曲线上点选位置。切换到“调直线”后，拖动橙色控制点可改变直线。</p>'))
}
pages.geo={prepare:updateEcc,panel:geoPanel,draw:geoDraw,
  down(p){
    if(S.tool==='tangent')return {key:'geoTangent'};
    let h=handleAt(p.px,p.py);
    if(h&&['geoA','geoB','center'].includes(h.key)&&!S.geoLock)return {key:h.key,base:h,guides:guideLines()};
    if(h&&S.tool==='line'){
      return geoHandleDrag(+h.key.slice(-1))
    }
  },
  drag(d,p){
    if(d.key==='geoTangent'){setGeoTangent(p);return}
    if(['geoA','geoB','center'].includes(d.key)){
      const axis=d.key==='geoA'?'x':d.key==='geoB'?'y':null;
      const base=d.base||d.start;
      const {dx,dy,hit}=snappedShift(d,p,base,{axis,lines:d.guides});
      const num=value=>hit.planar?value:+value.toFixed(4);
      if(d.key==='center'){S.h=num(base.x+dx);S.k=num(base.y+dy)}
      else{
        S[d.key==='geoA'?'a':'b']=Math.max(.05,num(abs(d.key==='geoA'?base.x+dx-S.h:base.y+dy-S.k)));
        updateEcc()
      }
    }
    else{
      let a=d.fixed;if(Math.hypot(p.x-a.x,p.y-a.y)*G.u<6)return;
      const before=p;p=snapGeoHandle(d,p);
      if(S.threeCircles&&abs(a.x-p.x)<1e-9){p=before;d.read=null}
      d.last=p;S.vertical=!S.threeCircles&&(d.read?abs(a.x-p.x)<1e-10:abs(a.x-p.x)*G.u<3);
      S.m=S.vertical?(S.pivot?S.m:0):(p.y-a.y)/(p.x-a.x);if(!finite(S.m)||abs(S.m)>1e4)S.m=1e4;S.c=S.vertical?a.x:a.y-S.m*a.x
    }updateRanges()
  },
  up(d){if(d.kind==='item'){paintPanel();requestDraw()}},
  click(p){geoSelect(p);if(p.touch)extra.geoTap=p},
  caption:()=>S.showLine===false?examples.geo[S.index].name+'  直线已隐藏':examples.geo[S.index].name+'   '+(S.vertical?'x='+fmt(S.c):'y='+lineTex(S.m,S.c))+'  '+conic().kind
};

function prepCalc(){
  if(inLH())return;
  setupModels([smartExpression(S.raw,'x')]);compileCalculus()
}
function compileCalculus(){
  const m=compiled.model,e={};
  compiled.f=describeCurve(x=>{e.x=x;return m.fn(e)},m.num);
  compiled.dt=null;
  const d=derivativeTree(m.num),f=compiled.f;
  if(d!==null)compiled.dt=toTex(d);
  const df=compiled.df=x=>slope(f,x);
  // The derivative may have a gap even when the original graph is continuous.
  let prior,breaks;
  df.edges=(a,b)=>{
    const cuts=f.edges(a,b);
    if(prior!==cuts){
     prior=cuts;
     breaks=cuts.map((p,j)=>{
      const gap=Math.min(p.x-(cuts[j-1]?.x??-Infinity),(cuts[j+1]?.x??Infinity)-p.x);
      return edgeAt(df,p.x,Math.min(Math.max(1,abs(p.x))*.005,gap*.1),new Set())
     }).filter(Boolean)
    }
    return breaks
  };
  compiled.ast=m.num
}
function calcPanel(){
  if(inLH())return lhPanel();
  const type=S.type;let html=eq('raw','f(x)=')+modelPanel(true);
  if(inNewton())return newtonPanel(html);
  if(type==='area')return areaTools()+html+pair(num('lo','积分下限 a'),num('hi','积分上限 b'))+check('rect','显示黎曼矩形')+(S.rect?
    seg('method',{left:'左端点',mid:'中点',right:'右端点'})+slider('n','n',1,100,1,'分割数'):'')+legend([[colors[0],'正值区域'],[colors[1],'负值区域']])+button('integralMap','map','各种积分有什么区别？','outline full');
  if(type==='taylor')html+=taylorOrder();
  html+=slider('x0','x₀',-5,5,.05,type==='diff'?'切点横坐标':type==='limit'?'趋近位置':'展开位置');
  if(type==='diff'){
    const show=S.secant!==false;
    html+=check('secant',L('显示割线与点 Q','Show secant and Q'),show);
    if(show)html+=slider('h','h',-3,3,.01,'两点水平距离')+row(button('shrink','shrink','让 h 减半','light grow')+button('swapH','repeat-2','换到另一侧','outline grow'));
    html+=check('deriv','显示导函数图像')+legend([[colors[0],'原函数'],[colors[2],'切线'],...(show?[[colors[1],'割线']]:[]),...(S.deriv?[[colors[3],L('导函数','Derivative')]]:[])])
  }
  if(type==='diff'&&!S.exam)html+=lhEntry();
  if(type==='limit')html+=slider('h','h',.0001,2,.0001,'取样距离',false)+row(button('shrink','shrink','距离缩小到 1/10','light grow')+button('restoreH','rotate-ccw','重置','outline'));
  if(type==='taylor')html+=legend([[colors[0],'原函数'],[colors[1],'泰勒多项式']]);
  return html
}
function tangentReadout(f,x,v,m){
 const symbolic=compiled.dt?formula("f'(x)="+compiled.dt):'';
 if(finite(m)){
  const method=symbolic||'<div class="small">'+L('斜率为数值近似','Numerical slope estimate')+'</div>';
  return result(method+L('切线方程','Tangent line')+formula('y='+lineTex(m,v-m*x)))
 }
 if(!finite(v))return result(L('函数在该点无定义，不能作切线。','The function is undefined here. There is no tangent at this point.'),true);
 const edges=f.edges(G.left,G.right),e=edges.find(p=>sameX(p.x,x));
 if(e?.split&&e.left.present&&e.right.present){
  return result(L('此点不连续，因而不可导。','The function is discontinuous here and has no derivative.'),true)
 }
 if(e?.corner){
  const h=edges.reduce((s,p)=>p===e?s:Math.min(s,abs(p.x-x)/4),.001*Math.max(1,abs(x)));
  const sec=t=>(f(t)-v)/(t-x);
  const left=sideAt(sec,x,-h).value,right=sideAt(sec,x,h).value;
  if(finite(left+right)&&!sameHeight(left,right)){
   const label=L('左右导数不同，此点不可导。','The one-sided derivatives differ. There is no derivative here.');
   return result(label+formula("f'_{-}(x_0)\\approx "+texNum(left,6)+",\\quad f'_{+}(x_0)\\approx "+texNum(right,6)),true)
  }
 }
 return result(L('此处没有可确定的有限导数。','No finite derivative could be determined at this point.'),true)
}
function secantTool(){
 if(S.type!=='diff')return '';
 const visible=S.secant!==false;
 const title=visible?L('隐藏割线与点 Q，保留切线','Hide the secant and Q, keep the tangent'):L('显示割线与点 Q','Show secant and Q');
 return tool('secantToggle',visible?'eye-off':'eye',visible?L('隐藏割线','Hide secant'):L('显示割线','Show secant'),false,title)
  .replace('<button ','<button aria-pressed="'+visible+'" ')
}
actions.secantToggle=()=>{
 if(S.mod!=='calc'||S.type!=='diff')return;
 stopMotion();saveUndo();S.secant=S.secant===false;render()
};
// When P and Q meet, pulling either way separates Q without moving the tangent.
// While the secant is hidden the same gesture moves P as usual.
function calculusHandle(p){
 if(!p||S.type!=='diff'||S.secant===false)return handleAt(p.px,p.py);
 const radius=p.touch||mobile()?21:14;
 let best=null,distance=radius;
 for(const h of handles){
  const d=Math.hypot(h.px-p.px,h.py-p.py);
  if(d<=distance){distance=d;best=h}
 }
 return best
}
function overSecant(p){
 if(!p||S.tool==='pan'||S.type!=='diff'||S.secant===false||!S.h)return false;
 const slope=cache.rates?.sec,y=compiled.f(S.x0);
 if(!finite(slope)||!finite(y))return false;
 const dx=abs(p.x-S.x0)*G.u;
 return dx>10&&abs(p.y-y-slope*(p.x-S.x0))*G.u/Math.hypot(1,slope)<(mobile()||p.touch?9:5.5)
}
function calcDraw(){
  if(inLH())return lhDraw();
  if(refreshModels())compileCalculus();syncModelEquations();
  if(inNewton())return drawNewton();
  const {type,x0,h,lo,hi,n}=S,{f,df}=compiled;
  let out='',v=f(x0);
  setToolbar(toolbar(tool('setCalcPan','hand','移动',S.tool==='pan')+rule+tool('calcPick','point',type==='area'?'拖动边界':type==='taylor'?'选展开点':type==='limit'?'选趋近点':'选切点',S.tool!=='pan')+secantTool()+snapTool()));
  viewport(13.5,9);grid();
  if(type==='diff'){
    let m=slope(f,x0),q=f(x0+h),sec=(q-v)/h;cache.rates={m,sec};
    if(S.deriv)graphCurve(df,colors[3],2.3,[6,5]);
    if(finite(m))straight(m,v-m*x0,colors[2],2.7);
    if(S.secant!==false&&finite(sec))straight(sec,v-sec*x0,colors[1],2.2,[8,5]);
    graphCurve(f,colors[0]);
    const together=S.secant!==false&&h===0&&finite(v);
    if(finite(v))grabDot(x0,v,colors[0],(together?'P = Q  ':'P ')+pointCanvas({x:x0,y:v},2),'x0','sw');
    else grabDot(x0,0,colors[3],L('此处无定义','Undefined'),'x0','sw');
    if(together){
      circ(G.x(x0),G.y(v),10.5,null,colors[1],2.7);
      handles.push({px:G.x(x0),py:G.y(v),key:'h',x:x0,y:v})
    }
    if(S.secant!==false&&h!==0){
      if(finite(q))grabDot(x0+h,q,colors[1],'Q '+pointCanvas({x:x0+h,y:q},2),'h','ne');
      else grabDot(x0+h,0,colors[1],L('此处无定义','Undefined'),'h','ne')
    }
    out=section('局部变化率')+(S.secant!==false?fact('割线斜率',h===0?'两点重合':pretty(sec,6)):'')+fact('切线斜率',pretty(m,6))+
      tangentReadout(f,x0,v,m);
    if(together)out+='<p class="small meet-note">'+(finite(m)?L('P 与 Q 重合，割线斜率无定义。左右拖动重合点，观察割线如何逼近切线。','P and Q coincide. The secant slope is undefined. Drag Q out to either side to compare the secant with the tangent.'):L('P 与 Q 重合，割线斜率无定义。向两侧拖出 Q，比较左右变化率。','P and Q coincide. The secant slope is undefined. Pull Q to either side and compare the rates.'))+'</p>';
    const crit=roots(df,G.left,G.right,600).filter(x=>finite(f(x))&&abs(slope(f,x))<1e-4).slice(0,8);
    if(crit.length){
      let data=crit.map(x=>({x,y:f(x)}));cache.features=data;
      out+=section('视窗内的驻点')+points(data);
      if(S.deriv)for(const p of data)graphDot(p.x,p.y,colors[3],pointCanvas(p,2),'nw',true)
    }
    if(S.deriv)curveName(df,colors[3],"f′(x)",1);
  }else if(type==='area'){
    const a=Math.min(lo,hi),b=Math.max(lo,hi);
    const x1=Math.max(a,G.left),x2=Math.min(b,G.right);
    if(x2>x1){
      for(let sign of [1,-1])for(const p of curveParts(f,x1,x2)){
        const fill=[[G.x(p.a),G.cy]],count=Math.max(5,Math.ceil(700*(p.b-p.a)/(x2-x1)));
        for(let i=0;i<=count;i++){
          const x=i===count?p.b:p.a+(p.b-p.a)*i/count,y=p.fn(x);
          fill.push([G.x(x),clamp(G.y(finite(y)?sign*Math.max(0,y*sign):0),-5*H,6*H)])
        }
        fill.push([G.x(p.b),G.cy]);poly(fill,null,0,(sign>0?colors[0]:colors[1])+'26')
      }
    }
    const dx=(hi-lo)/n,method={left:0,mid:.5,right:1}[S.method];
    let sum=0;
    for(let i=0;i<n;i++){
      let x=lo+i*dx,y=f(x+method*dx);sum+=dx*y;
      if(S.rect&&finite(y)){
        let col=y>=0?colors[0]:colors[1];g.fillStyle=col+'14';g.strokeStyle=col+'a0';g.lineWidth=1.15;
        g.fillRect(G.x(x),G.cy,dx*G.u,-y*G.u);g.strokeRect(G.x(x),G.cy,dx*G.u,-y*G.u)
      }
    }
    graphCurve(f,colors[0]);
    if(S.sector){
      for(let x of [lo,hi])segment(0,0,x,f(x),colors[3],2.1);
      const pts=[[G.cx,G.cy]];for(let i=0;i<=100;i++){const x=lo+i*(hi-lo)/100;pts.push([G.x(x),G.y(f(x))])}poly(pts,null,0,colors[3]+'25')
    }
    for(const [x,k,l] of [[lo,'lo','a'],[hi,'hi','b']]){
      if(finite(f(x)))segment(x,0,x,f(x),'#5f719d',1.8,[4,5]);
      grabDot(x,0,colors[3],l+' = '+pretty(x),k,k==='lo'?'sw':'se')
    }
    let val=integrateCurve(f,lo,hi),ar=integrateCurve(f,a,b,true);cache.signedArea=val;
    out=section('面积与积分')+result(formula('\\int_{'+texNum(lo)+'}^{'+texNum(hi)+'} f(x)\\,dx')+
      (finite(val)?'<strong>≈ '+pretty(val,7)+'</strong>':'积分未收敛或遇到未定义点，请检查区间。'),!finite(val))+
      fact('几何面积',finite(ar)?'≈ '+pretty(ar,6):'需分段检查')+(S.rect?fact('矩形和',pretty(sum,7))+fact('绝对误差',pretty(abs(sum-val),7)):'')+
      '<p class="small">拖动 a、b 改变范围。交换上下限会改变积分的符号。</p>';
  }else if(type==='limit'){
    let u=abs(h),left=f(x0-u),right=f(x0+u);
    graphCurve(f,colors[0]);straight(Infinity,x0,'#7889ae',1.5,[4,5]);
    for(const [x,y,col,label,loc] of [[x0-u,left,colors[2],'左侧','nw'],[x0+u,right,colors[1],'右侧','se']])graphDot(x,y,col,label+' '+pretty(y,5),loc,true);
    if(!finite(v)&&!f.edges(G.left,G.right).some(z=>sameX(z.x,x0))&&abs(left-right)<.2)circ(G.x(x0),G.y((left+right)/2),5,'white',colors[0]);
    grabDot(x0,0,colors[3],'x₀','x0','s');
    out=section(S.rightOnly?'右侧的函数值':'两侧的函数值')+(S.rightOnly?'':fact('左侧 f(x₀ − h)',pretty(left,8)))+fact('右侧 f(x₀ + h)',pretty(right,8))+fact('正中 f(x₀)',pretty(v,8))+
      result('逐步缩小 h，比较取样值的趋势。有限次取样不能证明极限存在。')
  }else{
    const coef=taylorCoefficients(f,compiled.ast,x0,n);cache.taylor=coef;
    graphCurve(f,colors[0]);
    if(coef.length===n+1&&coef.every(finite)){
      const t=x=>coef.reduceRight((v,c)=>v*(x-x0)+c,0);
      graphCurve(t,colors[1],2.6,[8,4]);curveName(t,colors[1],'P(x)',1);
      const terms=coef.map((c,i)=>{
        if(abs(c)<1e-12)return '';
        const k=Math.round(1/abs(c)),smallFraction=k>1&&k<=39916800&&abs(k*abs(c)-1)<3e-14;
        const scalar=smallFraction?'\\frac{1}{'+k+'}':texNum(abs(c),7);
        return (c<0?'-':'+')+(abs(c)===1&&i?'':scalar)+(i?(x0?'(x'+signed(-x0)+')':'x')+(i>1?'^{'+i+'}':''):'')
      }).filter(Boolean);
      if(!terms.length)terms.push('0');
      terms[0]=terms[0].replace(/^\+/,'');
      const series='<div class="formula series-terms">'+['P_{'+n+'}(x)\\approx',...terms].map(term=>'<span>'+K(term)+'</span>').join('')+'</div>';
      out=section('局部多项式')+result(series)+fact('距展开点 1 处误差',pretty(abs(t(x0+1)-f(x0+1)),6))+
        '<p class="small">在展开点匹配原函数的前 n 阶导数，公式系数为近似值。</p>'
    }else out=result(L('该点可能无定义、左右导数不同，或不支持此展开。请降低阶数或移动展开点。','The point may be undefined, its one-sided derivatives may differ or this expansion may be unsupported. Lower the order or move the centre.'),true);
    if(finite(v))grabDot(x0,v,colors[2],'展开点','x0');else grabDot(x0,0,colors[3],L('此处无定义','Undefined'),'x0')
  }
  curveName(f,colors[0],'f(x)');setReadout(out);
  setCursor(S.tool==='pan'?'grab':hover&&(calculusHandle(hover)||overSecant(hover))?'move':'crosshair')
}
pages.calc={caption:()=>inLH()&&S.lh==='custom'?lhCustomCaption():inLH()?examples.calc[S.index].name+'   '+(S.lh==='loop'?'x':'h')+' = '+pretty(S.lhX,6):null,spec:()=>({label:'f(x)',vars:'x'+params,hint:'用 x 表示自变量，a、b、k 等字母可调节。'}),panel:calcPanel,prepare:prepCalc,draw:calcDraw,
  down(p){
    if(inLH())return S.tool==='pan'||p.shift?undefined:{key:'lhX'};
    if(inNewton())return {key:'travel'};
    if(S.tool==='pan')return;
    let h=calculusHandle(p);
    if(S.type==='area'){
      if(Math.abs(S.lo-S.hi)*G.u<5&&Math.abs(S.lo-p.x)*G.u<16)return {key:'lo',both:true};
      const key=abs(S.lo-p.x)<abs(S.hi-p.x)?'lo':'hi',y=compiled.f(S[key]);
      if(abs(S[key]-p.x)*G.u<grabRadius(p)&&p.y>=Math.min(y,0)&&p.y<=Math.max(y,0))return {key}
    }
    if(h)return {key:h.key};
    if(overSecant(p))return {key:'h',secantRatio:S.h/(p.x-S.x0)}
  },
  drag(d,p){
    if(inLH())return lhSelect(p);
    if(inNewton())return newtonSeek(p.px,p);
    if(d.both){d.key=p.px>d.start.px?'hi':'lo';d.both=false}
    if(d.secantRatio){
      const near=abs(p.x-S.x0)*G.u<=grabRadius(p);
      p={...p,x:near&&snapEnabled()&&!p.alt?S.x0:S.x0+(p.x-S.x0)*d.secantRatio}
    }
    S[d.key]=snapCalcKey(d.key,p);updateRanges()
  },
  click(p){
    if(inLH()){if(S.tool!=='pan'&&!p.shift){saveUndo();lhSelect(p)}return}
    if(inNewton()){saveUndo();newtonSeek(p.px,p);return}
    if(S.tool==='pan'){if(abs(compiled.f(p.x)-p.y)*G.u<18){modelFocus('raw');flashMath('select',p)}return}
    saveUndo();
    const key=S.type==='area'?(abs(S.lo-p.x)<abs(S.hi-p.x)?'lo':'hi'):'x0';
    S[key]=snapCalcKey(key,p);updateRanges();flashMath('select',p);requestDraw()
  }
};
Object.assign(actions,{shrink(){saveUndo();S.h*=S.type==='limit'?.1:.5;updateRanges();requestDraw();persist()},swapH(){saveUndo();S.h=-S.h;updateRanges();requestDraw();persist()},restoreH(){saveUndo();S.h=1;updateRanges();requestDraw()},setCalcPan(){S.tool='pan';requestDraw()},calcPick(){S.tool='pick';requestDraw()}});
