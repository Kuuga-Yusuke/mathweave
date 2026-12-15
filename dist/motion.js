'use strict';
// A transient readout belongs to the gesture, never to the saved artwork.
let motionTag=null,motionTimer=0;
const dragDisplay=()=>prefs.dragFormula!==false&&!answerOpen()&&['plot','geo','calc','space','complex','signal'].includes(S.mod);
function closeMotionTag(){
  clearTimeout(motionTimer);motionTag=null;
  $('dragMath').classList.remove('shown');
}
function endMotionTag(delay=1220){
  if(!motionTag)return;
  motionTag.released=true;motionTag.before=null;motionTag.shown=false;
  clearTimeout(motionTimer);motionTimer=setTimeout(closeMotionTag,delay);
  requestDraw()
}
function beginTag(key,p,selection,control=''){
  if(modal.open||pinch!==null||inLH()||inNewton()||answerOpen())return;
  const preview=!control&&S.type==='plot'&&S.tool==='adjust'&&!key.startsWith('tan:')&&!S.curves[S.selected]?.ghost&&prefs.dragPreview!==false;
  if(!dragDisplay()&&!preview)return;
  let before=null;
  if(preview){
    const m=compiled.curves[S.selected]?.model;
    if(m){const old=m.fn;before=describeCurve(x=>old({x}),m.num)}
  }
  clearTimeout(motionTimer);motionTag={key,p,selection,control,before,released:false};requestDraw()
}
function flashMath(key,p,selection){
  closeMotionTag();beginTag(key,p,selection);endMotionTag()
}
function motionStart(d,p){
  closeMotionTag();
  if(!d||d.camera||d.key==='liftDrag'||d.key?.startsWith('mark:'))return;
  if(S.mod==='plot'||S.mod==='geo'||S.mod==='calc'||S.mod==='complex'||S.mod==='signal')beginTag(d.key||'pick',p)
}
function motionControl(key,dragging=false){
  if(!dragDisplay()||inNewton())return;
  if(S.mod==='signal'&&['freq','omega','T','sigma','N','period'].includes(key)){
    beginTag('frequency',null,null,key);if(!dragging)endMotionTag();return
  }
  if(isFieldType()&&key==='cut'){
    beginTag('fieldPiece',null,null,key);if(!dragging)endMotionTag();return
  }
  const control=/^(p|curves|lines|tune\w*)\./.test(key)||['a','b','m','c','k','h','r','ecc','t','x0','lo','hi','level'].includes(key);
  if(!control)return;
  beginTag('slider',null,null,key);if(!dragging)endMotionTag(1220)
}
function spectrumBubble(){
  if(!cache.chart)return;
  const color=colors[3];
  if(S.type==='series'){
    const a=cache.harm?.[S.N];if(!a||!finite(a.amp))return;
    const eqs=['A_{'+S.N+'}=\\sqrt{a_{'+S.N+'}^2+b_{'+S.N+'}^2}\\approx '+texNum(a.amp,5)];
    return {eqs,color,brief:L('第 '+S.N+' 次谐波','Harmonic '+S.N)+'   ·   '+pretty(S.N/S.period,4)+' Hz'}
  }
  const lap=S.type==='laplace',x=lap?S.omega:S.freq;
  const z=cache.data?.evaluate(x);if(!z||!finite(z.re+z.im))return;
  const base=lap?'F_T(s)':'\\widehat{f}_T(\\nu)';
  const phi=S.mode==='phase',m=z.abs();
  let tx={real:'\\Re '+base,imag:'\\Im '+base,mag:'|'+base+'|',phase:'\\arg '+base}[S.mode];
  let v={real:z.re,imag:z.im,mag:m,phase:z.arg()}[S.mode];
  tx+=phi&&m<1e-9?'\\;\\text{'+L('未定义','undefined')+'}':'\\approx '+texNum(v,5)+(phi?'\\,\\mathrm{rad}':'');
  const brief=(lap?'s = '+complexText(new Complex(S.sigma,S.omega),4):'ν = '+pretty(x,4)+' Hz')+'   ·   T = '+pretty(S.T,4)+' s';
  return {eqs:[tx],brief,color}
}
function fieldBubble(){
  const d=cache.field;if(!d||d.bad)return;
  const line=lineStudy(),vec=vectorStudy();
  const p=line?d.at(S.cut/100):d.cells[Math.round(S.cut*(d.count-1)/100)];
  const eqs=[line?(vec?'dW=(\\mathbf F\\cdot\\mathbf T)\\,ds':'dI=\\rho\\,ds'):(vec?'d\\Phi=(\\mathbf F\\cdot\\mathbf n)\\,dS':'dI=\\rho\\,dS')];
  const brief=vec&&line&&!p.jac?L('速度为零，单位切向未定义','Zero speed · unit tangent undefined'):
    (vec?(line?L('切向分量','Tangential component'):L('法向分量','Normal component')):'ρ')+' ≈ '+pretty(p.rate,5);
  return {eqs,brief,color:p.rate<0?colors[1]:colors[2]}
}
function motionContents(tag){
  const {key,control}=tag;
  if(key==='frequency'&&S.mod==='signal')return spectrumBubble();
  if(key==='fieldPiece'&&isFieldType())return fieldBubble();
  const hi=(sym,n)=>sym.replace(/_(\d+)/g,(_,d)=>Array.from(d,k=>'₀₁₂₃₄₅₆₇₈₉'[k]).join(''))+' = '+pretty(n,4);
  let eqs=[],color=colors[0],brief='',model=compiled.model;
  const value=get(control||'unused');
  if(S.type==='plot'){
    let num=key.startsWith('tan:')?+key.split(':')[1]:control.startsWith('lines.')?+control.split('.')[1]:tag.selection?.j;
    if(num!=null){
      const l=plotLines()[num];if(!l)return;
      color=l.color;eqs=[l.txt];brief=l.vertical?L('竖直线','Vertical line'):hi('m',l.k)+(l.point?'   T '+coordText(l.point.x,l.point.y,3):'');
    }else{
      const index=control.startsWith('curves.')?+control.split('.')[1]:tag.selection?.i??S.selected;
      const o=compiled.curves[index];if(!o||o.c.hidden)return;
      color=o.c.color;model=o.model;eqs=[curveIndex(index)+'(x)='+model.numTex];
      if(key==='moveFn'&&tag.p&&drag?.moved){
        const dx=drag.moveX??0,dy=drag.moveY??0;
        brief=hi('Δx',dx)+'     '+hi('Δy',dy);
        if(drag.constraint==='x'&&dx)brief=L(dx>0?'向右 ':'向左 ',dx>0?'Right ':'Left ')+pretty(abs(dx),4)+'   ·   x → x '+(dx>0?'− ':'+ ')+pretty(abs(dx),4);
        if(drag.constraint==='y'&&dy)brief=L(dy>0?'向上 ':'向下 ',dy>0?'Up ':'Down ')+pretty(abs(dy),4)+'   ·   f(x) '+(dy>0?'+ ':'− ')+pretty(abs(dy),4);
        tag.delta=brief
      }else if(tag.delta)brief=tag.delta;
      else if(o.c.locked)brief=L('曲线已锁定','Curve locked');
      else if(tag.selection&&finite(tag.selection.x))brief=coordText(tag.selection.x,o.fn(tag.selection.x),4);
      else if(key!=='slider'&&model.roles[key])brief=hi(model.roles[key].sym,model.val(key))
    }
  }else if(gbEnabled()){
    if(S.board.lesson||key==='gbDraft'||key==='gbDemo'||key==='slider'&&control?.endsWith('.demo.t'))return;
    const n=key==='geoControl'||key==='geoLine'||key==='geoTangent'?gbRuler():gbCurrent();
    if(!n)return;
    color=n.item.color;eqs=[n.conic?.tex||n.tex];
    brief=n.problem||gbName(n);
    if(n.line&&gbShape())brief=gbPairFor(gbShape(),n)?.cut?.kind||brief;
  }else if(S.mod==='geo'){
    if(S.showLine!==false&&(control==='m'||control==='c'||['geoTangent','geoControl','geoLine'].includes(key))){
      color=colors[1];eqs=[S.vertical?'x='+texNum(S.c):'y='+lineTex(S.m,S.c)];brief=S.threeCircles?(S.vertical?L('竖直线','Vertical line'):hi('m',S.m)):conic().kind
    }else{
      const o=conic();eqs=[o.tex];brief=o.circ?hi('R',S.a):o.par?hi('p',S.a):hi('e',S.ecc)
    }
  }else if(isLocus()&&key.startsWith('guide:')){
    const l=S.lines[+key.split(':')[1]];if(!l)return;
    color=l.color;eqs=[l.vertical?'x='+texNum(l.c):'y='+lineTex(l.k,l.c)];brief=hi('m',l.vertical?Infinity:l.k)
  }else if(S.type==='param2'){
    eqs=compiled.models.map((m,i)=>(i?'y':'x')+'(t)='+m.numTex);
    brief=hi('t',S.t)
  }else if(S.type==='implicit'){
    eqs=[normalizedConicTex(compiled.model)||compiled.model.numTex+'='+texNum(S.level)];
    if(S.pick)brief=coordText(S.pick.x,S.pick.y);
    else if(finite(S.ecc))brief=hi('e',S.ecc)
  }else if(S.type==='polar'){
    eqs=['r(\\theta)='+compiled.model.numTex];brief=hi('θ',S.t)+'   '+hi('r',compiled.at(S.t).r)
  }else if(model){
    if(control)model=compiled.models.find(m=>m.all.some(d=>d.loc===control))||model;
    const prefix=$('meq-'+model.key)?.dataset.prefix||'';
    eqs=[(prefix||'')+model.numTex];
    if(S.mod==='calc'){
      if(S.type==='area'){
        brief=hi('a',S.lo)+'    '+hi('b',S.hi);
        if(finite(cache.signedArea))brief+='    ∫ ≈ '+pretty(cache.signedArea,5)
      }else if(S.type==='diff'&&cache.rates){
        const {sec,m}=cache.rates;
        const rate=v=>finite(v)?pretty(v,5):L('未定义','undefined');
        brief=(S.secant===false?'':L('割线斜率 ','Secant ')+(S.h===0?L('点重合','P = Q'):rate(sec))+'   ·   ')+L('切线斜率 ','Tangent ')+rate(m)
      }else if(S.type==='limit')brief=hi('x₀',S.x0)+'    '+hi('h',S.h);
      else brief=hi('x₀',S.x0)
    }
    if(S.mod==='complex'){
      const z=new Complex(S.re,S.im),w=compiled.z(S.re,S.im);
      brief='z = '+complexText(z,3)+(W<=360?'\n→  ':'   →   ')+'w = '+tr(complexText(w,3))
    }
    if(S.mod==='space'){
      const swatch=$('meq-'+model.key)?.closest('.equation')?.querySelector('.swatch');
      if(swatch?.style.getPropertyValue('--color'))color=swatch.style.getPropertyValue('--color')
    }
  }
  if(control&&finite(value)){
    const d=compiled.models?.flatMap(m=>m.all).find(f=>f.loc===control)||model?.all?.find(f=>f.loc===control);
    if(d||!brief)brief=hi(d?.sym||control.split('.').at(-1),value)
  }
  if(isLocus()&&key==='locMove'&&drag?.moved)brief=hi('Δx',drag.moveX??0)+'    '+hi('Δy',drag.moveY??0);
  if(!eqs.length)return;
  return {eqs,brief,color}
}
function motionUpdate(){
  const tag=motionTag;if(!tag||!dragDisplay())return;
  if(tag.released&&tag.shown)return;
  if(!tag.released&&drag?.prev)tag.p=drag.prev;
  const data=motionContents(tag);if(!data)return;
  const el=$('dragMath'),content=data.eqs.map(s=>'<div class="drag-tex">'+K(s)+'</div>').join('');
  const label=data.brief?'<div class="drag-sub">'+esc(tr(data.brief))+'</div>':'';
  el.style.setProperty('--series',data.color);syncHTML(el,content+label);
  // Reserve the actual side controls before measuring. Font metrics can make
  // a single readout too wide for the remaining space on a small screen.
  const corner=$('corner');
  const gutter=corner.offsetWidth?Math.max(20,W-corner.offsetLeft+18):20;
  const maxH=Math.min(Math.max(40,H-24),Math.max(96,Math.min(H*.33,136)));
  el.style.maxHeight=maxH+'px';
  el.style.maxWidth=W<=480?Math.max(100,W-gutter)+'px':'';
  for(let formula of el.querySelectorAll('.drag-tex')){
    const m=formula.querySelector('.katex');if(!m)continue;
    if(!m.dataset.sized){
      const w=m.scrollWidth,fit=formula.clientWidth;
      if(w>fit+2){
        m.style.fontSize=Math.max(12,Math.floor(parseFloat(getComputedStyle(m).fontSize)*fit/w))+'px';
        if(m.scrollWidth>fit+2){m.style.whiteSpace='normal';m.style.maxWidth='100%'}
        if(m.scrollWidth>fit+2)m.style.fontSize=Math.max(9,Math.floor(12*fit/m.scrollWidth))+'px'
      }
      m.dataset.sized='1'
    }
  }
  const w=el.offsetWidth,h=el.offsetHeight;
  const x=tag.p?.px??W/2,y=tag.p?.py??H/2;
  const floor=H-h-(mobile()?12:17),ceiling=Math.min(floor,mobile()?74:86);
  let x0=clamp(x-w/2,10,W-w-10),y0=ceiling;
  if(tag.p){
    const pad=mobile()?80:55;
    const bx=clamp(x-w/2,11,W-w-11);
    const possible=[[bx,y-h-pad],[bx,y+pad],[x+pad,y-h/2],[x-w-pad,y-h/2],[12,ceiling],[W-14-w,ceiling],[12,floor-30]];
    const stage=$('stage').getBoundingClientRect(),protectedAreas=[];
    for(const id of ['float','tools','corner','topright','hud','coord','bottom','snapBadge']){
      const node=$(id);if(!node||!node.children.length&&id!=='snapBadge')continue;
      const r=node.getBoundingClientRect();if(!r.height||!r.width)continue;
      protectedAreas.push([r.left-stage.left-5,r.top-stage.top-5,r.right-stage.left+5,r.bottom-stage.top+5])
    }
    const left=11,right=Math.max(left,W-gutter-w+left);
    for(const [l,t,r,b] of protectedAreas){
      possible.push([bx,t-h-2],[bx,b+2],[l-w-2,y-h/2],[r+2,y-h/2])
    }
    possible.push([left,y-h-pad],[right,y-h-pad],[left,y+pad],[right,y+pad],[right,ceiling],[right,floor-30]);
    if(S.mod==='signal'&&cache.chart){
      const c=cache.chart,above=c.top-38-h;
      protectedAreas.push([0,c.top-32,W,c.t+2],[0,c.b+2,W,H]);
      if(c.dot)protectedAreas.push([c.dot[0]-15,c.dot[1]-15,c.dot[0]+15,c.dot[1]+15]);
      possible.push([bx,above],[left,above],[right,above],[left,c.t+5],[W-w-12,c.t+5],[left,c.b-h-3],[W-w-12,c.b-h-3]);
    }
    let best=Infinity;
    for(let [a,b] of possible){
      a=clamp(a,8,W-w-8);b=clamp(b,ceiling,floor);
      const overlap=(l,t,r,z)=>a<r&&b<z&&a+w>l&&b+h>t;
      let cost=Math.hypot(a+w/2-x,b+h/2-y)+Math.max(0,b-y)*.24;
      if(overlap(x-23,y-26,x+23,y+(mobile()?65:25)))cost+=1e4;
      for(const r of protectedAreas)if(overlap(...r))cost+=1650;
      for(const m of handles)if(overlap(m.px-12,m.py-12,m.px+12,m.py+12))cost+=340;
      for(const rect of occupied)if(overlap(...rect))cost+=58;
      if(cost<best){best=cost;x0=a;y0=b}
    }
  }
  el.style.left=Math.round(x0)+'px';el.style.top=Math.round(y0)+'px';
  el.classList.add('shown');tag.shown=true
}
function previewPreviousCurve(){
  if(!motionTag?.before||!drag?.moved||motionTag.released)return;
  graphCurve(motionTag.before,'#7084a9a3',1.9,[6,6]);
  if(drag.key==='moveFn'&&drag.origin&&Math.hypot(drag.moveX,drag.moveY)*G.u>14){
    const {x,y}=drag.origin,xx=x+drag.moveX,yy=y+drag.moveY;
    if(!finite(x+y+xx+yy))return;
    const col=S.curves[S.selected].color;
    segment(x,y,xx,y,col+'a0',1.5,[3,3]);segment(xx,y,xx,yy,col+'a0',1.5,[3,3]);
    graphDot(x,y,'#8095b1');graphDot(xx,yy,col)
  }
}
