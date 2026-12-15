'use strict';
Object.assign(variations.plot,{polar:'极坐标',param2:'参数方程',implicit:'隐式曲线'});
function locusEx(type,name,data,hint,steps){
  example('plot',type,name,hint,steps,{...data,t0:0,t1:data.t1??TAU,t:data.t??1,trace:false,tangent:false,level:0});
}
locusEx('polar','四瓣玫瑰线',{raw:'4cos(2q)'},'半径变成负数时，点会跑到哪边？','播放角度 θ。半径为 0 时曲线经过原点。|半径为负时，点落在与 θ 相差 π 的方向上。|把 2 改成 3，比较花瓣的数量。');
locusEx('polar','心形线',{raw:'2(1-cos(q))'},'哪个角度对应心形的尖点？','半径为零时曲线经过原点。|把减号改为加号，观察开口方向。');
locusEx('polar','阿基米德螺线',{raw:'q/4',t1:6*PI,t:4},'绕一圈增加的半径相同吗？','每转一圈角度增加 2π。|半径与角度成正比，相邻两圈之间的径向距离为 π/2。');
locusEx('param2','李萨如图形',{X:'4sin(3t)',Y:'3sin(2t)'},'两个方向频率不同，何时回到出发点？','打开逐段绘制，播放参数 t。|两个方向的频率之比为有理数时，会形成闭合轨迹。');
locusEx('param2','滚动圆的摆线',{X:'t-sin(t)-pi',Y:'1-cos(t)'},'两个尖点之间有多远？','一个半径为 1 的圆滚动一周，圆心向前走了 2π。|在尖点处，两个坐标的变化率同时为零。');
locusEx('param2','椭圆的参数方程',{X:'4cos(t)',Y:'2sin(t)'},'同样的参数增量对应相同弧长吗？','播放 t，比较长轴端和短轴端附近的速度。|把两坐标分别除以 4、2 后平方相加，可以消去参数。');
locusEx('implicit','旋转的椭圆',{raw:'x^2+x y+2y^2-8'},'含有 xy 项的曲线一定对齐坐标轴吗？','移动等值线高度，观察长轴方向。|选择“切线”，点击曲线上的点。梯度垂直于等值线。');
locusEx('implicit','双纽线',{raw:'(x^2+y^2)^2-12(x^2-y^2)'},'两条支线怎样在原点相遇？','把等值线高度先降低，再升高。|原点的梯度为零，常规的隐函数求导公式在这里失效。');
locusEx('implicit','心形曲线',{raw:'(x^2+y^2-1)^3-x^2 y^3',view:{x:0,y:.2,z:2.8}},'为什么曲线关于 y 轴对称？','在表达式里把 x 换成 −x，所有项都没有变化。|试着改变等值线高度，观察尖点附近的变化。');
function isLocus(){return S.mod==='plot'&&S.type!=='plot'}
function plotModeMenu(el){
  menu(el,Object.entries(variations.plot).map(([k,v],i)=>button('seg:type:'+k,['chart-spline','radar','route','spline'][i],i?v:'直角坐标函数',S.type===k?'active':'')).join(''),'left')
}
function implicitInput(raw){
  if(S.mod!=='plot'||!['plot','implicit'].includes(S.type))return;
  const s=raw.trim().replace(/\$/g,'').replace(/＝/g,'=');
  const m=s.match(/^(.+?)(?<![<>=!])=(?!=)(.+)$/);
  if(m&&(S.type==='implicit'&&/^\s*y\s*$/.test(m[1])||!/^\s*(?:y|[a-z]\s*\(\s*x\s*\)|f\s*\(\s*x\s*,\s*y\s*\))\s*$/i.test(m[1]))){
    const a=compile(m[1],'xy'+params),b=compile(m[2],'xy'+params);
    const joined='('+m[1]+')-('+m[2]+')';compile(joined,'xy'+params);return {raw:joined,tex:a.tex+'='+b.tex}
  }
}
function locusPanel(){
  const pol=S.type==='polar';
  if(S.type==='implicit')return eq('raw','F(x,y)=')+
    (S.fromElimination?'<div class="math-tip">这是消元后的全体点。原参数区间可能只覆盖一段。</div>':'')+
    modelPanel(false)+row((compiled.model.conic?button('implicitParam','route','化为参数方程','tiny-action'):'')+button('implicitPolarDialog','radar','极坐标表示','tiny-action'),'smart-links')+
    (S.frozen?'':smartGroup('等值线高度',slider('level','c',-5,5,.05,'F(x,y) = c')+'<p class="small">几何参数对应 F = 0。改变高度会切换到另一条等值线。网格采样可能遗漏孤立点、重合边界与极细分支。</p>',!!S.level));
  const exam=S.exam?.startsWith('h20'),focus=exam&&S.p.k!=null?'k':exam&&S.p.a!=null?'a':'';
  const primary=focus?'<div id="examTune">'+slider('p.'+focus,focus,focus==='k'?1:.2,focus==='k'?4:6,focus==='k'?1:.02,focus==='k'?'幂次':'极径系数')+'</div>':'';
  return (pol?eq('raw','r(\\theta)='):eq('X','x(t)=')+eq('Y','y(t)=',colors[2]))+(S.mirror?'<div class="math-tip">同时绘制正负两支。蓝点和转换推导对应正平方根，浅色曲线对应负平方根。</div>':S.includePole?'<div class="math-tip">提取极径后，单独保留极点。</div>':'')+primary+trajectoryPanel()+(S.exam?'':button('coordinateExams','notebook-pen','高考真题 · 坐标系与参数方程','coordinate-bank'))+(exam?'':pol?modelPanel(false,3):jointPanel())
}
function prepLocus(){
  const e={};
  S.projection??=true;S.direction??=true;S.coordGrid??=S.type==='polar'?'polar':'xy';
  S.inset??=S.type!=='implicit'&&!mobile();
  if(S.type==='implicit'){
    const m=smartExpression(S.raw,'xy','tune',{title:'隐式曲线',special:implicitSpecial,moves:[['dx','水平平移','h'],['dy','竖直平移','k']],gainLabel:'函数值倍率'});
    setupModels([m]);updateEcc();compiled.field=(x,y)=>{e.x=x;e.y=y;return m.fn(e)-S.level};return
  }
  if(S.type==='polar'){
    const m=smartExpression(S.raw,'q','tune',{special:polarSpecial,moves:[['dx','旋转角 · 弧度','δ'],['dy','极径增量','v']],shiftLabel:'旋转与极径',hint:'用 θ − δ 代入时，δ 为正表示逆时针旋转。增大极径会沿射线移动各点。'});
    setupModels([m]);
    compiled.at=t=>{e.q=t;const r=m.fn(e);return {x:r*Math.cos(t),y:r*Math.sin(t),r}}
  }else{
    const parts=['X','Y'].map(k=>smartExpression(S[k],'t','tune'+k,{key:k,name:k.toLowerCase()+'(t)',moves:[['dx','参数起点偏移','τ'],['dy',k==='X'?'水平平移':'竖直平移',k==='X'?'h':'k']],shiftLabel:k==='X'?'横向平移与时移':'纵向平移与时移',hint:'只调整当前分量。平移整条轨迹时，用 x(t) 的横移量和 y(t) 的纵移量。'}));
    for(let part of parts)for(let field of part.fields){
      if(field.letter==='k'&&S.exam?.startsWith('h20a'))field.label='幂次';
      if(field.letter==='a'&&S.X==='1+t*cos(a)'&&S.Y==='-1+t*sin(a)')field.label='方向角 · 弧度'
    }
    setupModels(parts);preparePair();
    compiled.at=t=>{e.t=t;return {x:parts[0].fn(e),y:parts[1].fn(e)}}
  }
}
function locusToolbar(imp){
  const name={xy:'直角网格',polar:'极坐标网格',both:'双网格'}[S.coordGrid];
  const tip='切换直角网格、极坐标网格、叠加显示';
  setToolbar(toolbar(tool('tool:pan','hand','移动',S.tool==='pan')+tool('tool:pick','point','取点',S.tool==='pick')+(imp&&implicitAxes()?tool('tool:adjust','adjust','调形',S.tool==='adjust'):'')+tool('tool:tangent','tangent','切线',S.tool==='tangent')+rule+
    tool('cycleGrid','radar',name||'网格',S.coordGrid==='both',tip)+(!imp?tool('toggleInset','chart-spline','对照图',S.inset,'对照参数与坐标变化'):'')))
}
function locusGuide(){
  const m=compiled.models[0],pol=S.type==='polar';
  let out='';
  if(S.type==='implicit'){
    out=section('当前等值线')+formula(m.numTex+'='+texNum(S.level));
    if(S.coordGrid!=='xy')out+=result('在极坐标下'+formula(shortExpr(implicitPolar(m.num),'q')+'='+texNum(S.level)));
    return out
  }
  if(cache.convId===compiled.modelSig)return cache.convHTML;
  cache.convId=compiled.modelSig;
  const rel=getLocusCartesian();cache.relation=rel;
  if(pol)out=section('从极坐标到直角坐标')+formula('x=r\\cos\\theta,\\quad y=r\\sin\\theta');
  if(rel)out+=section('普通方程','<span class="small">'+rel.name+'</span>')+formula(rel.tex)+'<p class="small">'+rel.note+' 实际轨迹还受参数区间限制。</p>';
  if(!rel&&!pol)out+=section('同一点的极坐标')+formula('\\rho=\\sqrt{x^2+y^2},\\quad\\varphi=\\operatorname{atan2}(y,x)');
  cache.convHTML=out;return out
}

function implicitPaths(){
  const stride=drag||anim?8:4.5,m=Math.ceil(W/stride),n=Math.ceil(H/stride),f=compiled.field;
  let prev,segments=[];
  for(let j=0;j<=n;j++){
    let row=new Float64Array(m+1),y=j*stride;
    for(let i=0;i<=m;i++)row[i]=f(G.X(i*stride),G.Y(y));
    if(j)for(let i=1;i<=m;i++){
      const a=prev[i-1],b=prev[i],c=row[i],d=row[i-1];
      if(!finite(a+b+c+d)||((a>=0)===(b>=0)&&(b>=0)===(c>=0)&&(c>=0)===(d>=0)))continue;
      const x=i*stride,h=stride,pts=[];
      function hit(u,v,px,py,dx,dy){
        if((u>=0)===(v>=0))return;
        let t=u/(u-v),cx=px+dx*t,cy=py+dy*t;
        let res=f(G.X(cx),G.Y(cy));
        if(finite(res)&&abs(res)<.7*(abs(u)+abs(v))+1e-10)pts.push([cx,cy])
      }
      hit(a,b,x-h,y-h,h,0);hit(b,c,x,y-h,0,h);hit(c,d,x,y,-h,0);hit(d,a,x-h,y,0,-h);
      if(pts.length===4&&((a+b+c+d>=0)!==(a>=0)))pts.unshift(pts.pop());
      for(let k=0;k+1<pts.length;k+=2)segments.push([pts[k],pts[k+1]])
    }
    prev=row
  }
  return segments
}
function locusDraw(){
  let imp=S.type==='implicit',pol=S.type==='polar';
  refreshModels();syncModelEquations();locusToolbar(imp);
  viewport(13.6,10.5);coordinateGrid();
  let box=insetBox();if(box&&!imp)occupied.push([box.x,box.y,box.x+box.w,box.y+box.h]);
  let p,tx,ty,out='';
  if(imp){
    let id=[S.raw,S.level,compiled.modelSig,S.view.x,S.view.y,S.view.z,!!(drag||anim),W,H].join(':');
    if(cache.id!==id){cache.id=id;cache.segments=implicitPaths()}
    g.beginPath();g.strokeStyle=colors[0];g.lineWidth=2.85;
    for(let [a,b] of cache.segments){g.moveTo(...a);g.lineTo(...b)}g.stroke();
    drawImplicitHandles();out=locusGuide();
    if(!cache.segments.length)out+=result('当前视窗未检出等值线。可缩小视图或调整高度。',true);
    if(S.tool!=='adjust'&&S.pick&&S.pick.level===S.level){
      p=S.pick;
      const fx=slope(x=>compiled.field(x,p.y),p.x),fy=slope(y=>compiled.field(p.x,y),p.y);tx=fy;ty=-fx
    }
  }else{
    let id=[S.t0,S.t1,compiled.modelSig].join('|');
    if(cache.id!==id){
      cache.id=id;cache.samples=Array.from({length:2401},(_,i)=>{let t=S.t0+(S.t1-S.t0)*i/2400;return {...compiled.at(t),t}})
    }
    if(S.includePole)graphDot(0,0,colors[0],'极点','sw',true);
    if(S.mirror){
      let points=[],last;
      for(const q of cache.samples){
        if(S.trace&&q.t>S.t)break;
        const x=G.x(-q.x),y=G.y(-q.y);
        if(last&&Math.hypot(last[0]-x,last[1]-y)>.6*Math.max(W,H))points.push(null);
        points.push([x,y]);last=[x,y]
      }
      poly(points,'#85a6ef',2.5)
    }
    let pen=false,prev;g.beginPath();g.lineWidth=3;g.strokeStyle=colors[0];
    for(let q of cache.samples){
      if(S.trace&&q.t>S.t)break;
      if(!finite(q.x+q.y)){pen=false;continue}
      let v=[G.x(q.x),G.y(q.y)];
      if(!pen||Math.hypot(v[0]-prev[0],v[1]-prev[1])>Math.max(W,H)*.6)g.moveTo(...v);else g.lineTo(...v);
      pen=true;prev=v
    }g.stroke();
    p=compiled.at(S.t);tx=slope(t=>compiled.at(t).x,S.t);ty=slope(t=>compiled.at(t).y,S.t);
    livePoint(p);projectionAt(p,pol);directionArrow(p,tx,ty);
    out=locusGuide();
    if(typeof coordinateExamOverlay==='function')out+=coordinateExamOverlay(p);
  }
  if(p&&finite(p.x+p.y)){
    if(imp&&S.coordGrid!=='xy'){projectionAt(p,false);out+=result(polarPointText(p))}
    grabDot(p.x,p.y,colors[0],(S.companion==='both'?'Q ':'P ')+coordText(p.x,p.y,3),'trace');
    if(imp)out+=fact('坐标',coordText(p.x,p.y,6));
    if(S.tangent||S.tool==='tangent'){
      if(finite(tx+ty)&&Math.hypot(tx,ty)>1e-8){
        const vertical=abs(tx)<1e-8,m=vertical?Infinity:ty/tx,c=vertical?p.x:p.y-m*p.x;
        straight(m,c,colors[1],2.3);
        out+=result('切线方程'+formula(vertical?'x='+texNum(c):'y='+lineTex(m,c)))
      }else out+=result('该点的导数或梯度不足以确定切线。',true)
    }
  }
  if(!imp)drawInset(p);
  setCursor(hover&&inInset(hover)?'ew-resize':hover&&handleAt(hover.px,hover.py)?'move':S.tool==='pan'?'grab':'crosshair');setReadout(out)
}
function selectLocus(p,nearOnly=false){
  let best=Infinity;
  if(S.type==='implicit'){
    let pos=null;
    for(let line of cache.segments)for(let pt of line){
      let d=Math.hypot(p.px-pt[0],p.py-pt[1]);if(d<best){best=d;pos=pt}
    }
    if(!pos||nearOnly&&best>18)return;
    let x=G.X(pos[0]),y=G.Y(pos[1]);const f=compiled.field;
    for(let k=0;k<5;k++){
      let v=f(x,y),u=slope(q=>f(q,y),x),w=slope(q=>f(x,q),y),norm=u*u+w*w;
      if(!finite(v+norm)||norm<1e-13)break;
      x-=v*u/norm;y-=v*w/norm
    }
    S.pick={x,y,level:S.level}
  }else{
    let choice=S.t;
    for(let q of cache.samples){
      let d=Math.hypot(q.x-p.x,q.y-p.y);
      if(finite(d)&&(d<best-1e-9||abs(d-best)<1e-9&&abs(q.t-S.t)<abs(choice-S.t))){best=d;choice=q.t}
    }
    if(!finite(best)||nearOnly&&best*G.u>18)return;
    const delta=(S.t1-S.t0)/2400;
    let a=Math.max(S.t0,choice-delta),b=Math.min(S.t1,choice+delta);
    const dist=t=>{let v=compiled.at(t);return Math.hypot(v.x-p.x,v.y-p.y)};
    for(let i=0;i<32;i++){let u=(2*a+b)/3,v=(a+2*b)/3;if(dist(u)<dist(v))b=v;else a=u}
    S.t=dist((a+b)/2)<best?(a+b)/2:choice;
    updateRanges()
  }
  requestDraw();return true
}
const planePage=pages.plot;
const locus={panel:locusPanel,draw:locusDraw,prepare:prepLocus,
  spec:key=>S.type==='polar'?{label:'r(\\theta)',vars:'q'+params,hint:'用 q、θ 或 \\theta 表示极角。字母 a、b、k 等会生成滑块。'}:S.type==='implicit'?{label:'F(x,y)',vars:'xy'+params,hint:'可直接输入完整等式，如 (x−1)² + y² = 9。'}:{label:key.toLowerCase()+'(t)',vars:'t'+params,hint:'用 t 表示参数，或粘贴一组方程，如 x=4cos(t); y=2sin(t)。也支持 LaTeX 的 cases 环境。'},
  down(p){
    if(S.type==='implicit'&&S.tool==='adjust'){
      const h=handleAt(p.px,p.py),axes=implicitAxes();
      if(h&&axes)return {key:h.key,axes};
      if(axes&&abs(compiled.field(p.x,p.y))<.07)return {key:'impCenter',axes};
      return
    }
    if(inInset(p))return {key:'inset'};if(handleAt(p.px,p.py))return {key:'trace'}},
  drag(d,p){if(d.axes)return implicitDrag(d,p);if(d.key==='inset')traceInset(p);else selectLocus(p)},
  click(p){
    if(S.tool==='adjust'){revealPanel('inspector');return}
    if(inInset(p)){saveUndo();traceInset(p);return}
    const prev=structuredClone(S);
    if(selectLocus(p,S.tool==='pan')){beginTag('trace',p);
      undos.push(prev);if(undos.length>60)undos.shift();redos=[];historyButtons();
      if(S.tool==='pan'&&!S.exam)modelFocus(S.part);else if(S.exam)revealPanel('examTune')
    }
  },
  caption:()=>S.type==='param2'?'x = '+compiled.models[0].numTex+'    y = '+compiled.models[1].numTex:S.type==='implicit'?compiled.model.numTex+' = '+fmt(S.level):'r = '+compiled.model.numTex
};
pages.plot={title:'表达式'};
for(const k of ['panel','draw','prepare','spec','down','drag','click','caption'])pages.plot[k]=(...a)=>(isLocus()?locus:planePage)[k]?.(...a);
actions.plotModes=(_,__,el)=>plotModeMenu(el);
const defaultTool=actions.tool;
actions.tool=t=>{if(!isLocus())return defaultTool(t);S.tool=t;S.tangent=t==='tangent';if(t==='adjust')notice('拖动绿色点平移，拖动轴端点调整长度。',3500);paintPanel();requestDraw();persist()};
