'use strict';
const snapLabels={
 contact:['切点 P','Tangency point P'],samePoint:['与 P 重合','Coincident with P'],
 zero:['零点','Zero'],yaxis:['纵截距','y-intercept'],high:['极大值点','Local maximum'],low:['极小值点','Local minimum'],
 highest:['视窗最大值点','Window maximum'],lowest:['视窗最小值点','Window minimum'],
 corner:['不可导点','Not differentiable'],hole:['可去间断点','Removable gap'],
 jump:['跳跃间断点','Jump'],pole:['无界间断点','Unbounded break'],end:['定义域边界','Domain boundary'],
 join:['分段交界','Branch boundary'],cross:['交点','Intersection'],bound:['区间端点','Endpoint']
};
function snapLabel(p){
 if(p.label)return p.label;
 const first=['contact','samePoint','hole','jump','pole','corner','end','cross','highest','lowest','high','low','zero','join','bound','yaxis'].find(k=>p.kinds.has(k));
 const kind=L(...snapLabels[first||'join']);
 return kind+(p.kinds.has('zero')&&first!=='zero'?' · '+L('零点','Zero'):'')
}
function snapReading(p,d=4){
 if(p.projection||!finite(p.y))return 'x = '+pretty(p.x,6);
 return (p.excluded?'○ ':'')+pointCanvas(p,d)
}
function snapChip(p,label,color,loc,bold=false){
 const x=G.x(p.x),y=G.y(p.y);
 const reading=snapReading(p,W>500?4:3);
 if(chip(x,y,label+'  '+reading,color,loc,bold))return;
 // A short decimal pair can fit beside an axis when a long exact value cannot.
 const compact=p.projection?reading:(p.excluded?'○ ':'')+coordText(p.x,p.y,3);
 if(compact!==reading&&chip(x,y,label+'  '+compact,color,loc,bold))return;
 if(chip(x,y,compact,color,loc,bold))chip(x,y,label,color,'n',bold)
}
const snapEnabled=()=>prefs.snap!==false;
function snapTip(){if(S.tool==='adjust'||S.tool==='shift')return L('吸附原点、坐标轴、直线和整数刻度。按住 Alt 暂时关闭。','Snap to the origin, axes, lines and integer ticks. Hold Alt to bypass.');if(S.mod==='geo')return L('吸附焦点、圆心、顶点、交点与切点。按住 Alt 临时取消。','Snap to foci, centres, vertices, intersections and tangencies. Hold Alt to bypass.');return L('自动吸附特殊点，按住 Alt 临时取消','Snap to key points. Hold Alt to bypass.')}
function snapTool(){
 return tool('snapToggle','magnet',L('吸附','Snap'),snapEnabled(),snapTip()).replace('<button ','<button aria-pressed="'+snapEnabled()+'" ')
}
actions.snapToggle=()=>{
 prefs.snap=!snapEnabled();clearSnap();requestDraw();persist();
 toast(snapEnabled()?L('已开启特殊点吸附，按住 Alt 可暂时关闭','Snap on. Hold Alt to bypass.'):L('已关闭特殊点吸附','Snap off'))
};
let snapTimer=0;
function clearSnap(){
 clearTimeout(snapTimer);snapTimer=0;
 if(extra)delete extra.snap;
 const badge=$('snapBadge');if(badge)badge.hidden=true
}
function releaseSnap(){
 clearTimeout(snapTimer);
 if(extra.snap)snapTimer=setTimeout(()=>{clearSnap();requestDraw()},1060)
}
function setSnap(p,key,px,py){
 clearTimeout(snapTimer);
 if(!p){clearSnap();return}
 extra.snap={point:p,key,px,py};
 const el=$('snapBadge'),label=snapLabel(p)+'　'+(p.ruler?p.ruler+' = '+pretty(p.value,6):p.planar?coordText(p.x,p.y,4):S.mod==='plot'?snapReading(p):'x = '+pretty(p.x,6));
 if(el.textContent!==label)el.textContent=label;
 el.hidden=false;
 if(!drag&&rangeFinger==null)releaseSnap()
}
function paintSnap(){
 const entry=extra.snap,badge=$('snapBadge');
 if(!entry||!snapEnabled()||drawingOverlay()){badge.hidden=true;return}
 const {point,px,py}=entry,x=G?G.x(point.x):px,y=G&&finite(point.y)?G.y(point.y):py;
 if(!finite(x)||x<0||x>W){badge.hidden=true;return}
 if(point.planar&&!drag){
   const label=snapLabel(point)+'　'+pointCanvas(point,4);
   if(badge.textContent!==label)badge.textContent=label
 }
 const top=mobile()?74:86;
 if(G&&point.planar)placementGuides(point);
 else if(G&&!point.ruler){
   const h=finite(y)&&y>0&&y<H?y:clamp(G.cy,top+5,H-45);
   path(x,top,x,H-18,'#11977889',1.3,[4,5]);
   if(finite(point.y)&&!point.projection&&h===y)circ(x,h,11,null,'#008968',2);
 }
 const w=badge.offsetWidth,h=badge.offsetHeight;
 const ref=finite(py)?py:y;
 const x0=clamp(x-w/2,8,Math.max(8,W-w-8)),y0=ref>H*.48?top:Math.max(top,H-h-60);
 badge.style.left=x0+'px';badge.style.top=clamp(y0,5,Math.max(5,H-h-5))+'px'
}
function grabRadius(p){return p?.touch||mobile()?13:8.5}
function nearestSnap(options,key,dist,radius,hold){
 const current=hold&&extra.snap?.key===key?extra.snap.point:null;
 let target=null,score=radius;
 if(current&&dist(current)<radius*1.55){target=current;score=dist(current)*.68}
 for(const c of options){
   const s=dist(c);if(s<=score&&!(target&&!target.excluded&&c.excluded&&s===score)){score=s;target=c}
 }
 return target
}
function snapAbscissa(f,x,key,p,span=G,hold=!!drag){
 if(!span||!f?.landmarks||!snapEnabled()||p?.alt){clearSnap();return x}
 const {left,right,u}=span,points=f.landmarks(left,right);
 // A small chart such as the two-panel integral needs room between stops.
 const radius=span===G?grabRadius(p):Math.min(grabRadius(p),.033*(right-left)*u);
 // The fixed point can have an arbitrary abscissa. Prefer P even when
 // a stationary point or zero sits a few pixels away.
 let found;
 if(key==='h'&&S.type==='diff'&&S.secant!==false&&finite(f(S.x0))){
  const wasHere=hold&&extra.snap?.key===key&&extra.snap.point.x===S.x0;
  if(abs(x-S.x0)*u<=radius*(wasHere?1.5:1)){
   found={x:S.x0,y:f(S.x0),kinds:new Set([finite(slope(f,S.x0))?'contact':'samePoint'])}
  }
 }
 found??=nearestSnap(points,key,c=>abs(c.x-x)*u,radius,hold);
 const px=span===G?G.x(found?.x??x):span.X(found?.x??x);
 setSnap(found,key,px,p?.py);return found?.x??x
}
function plotSnap(p,key,hold=false,show=true){
 if(!G||!snapEnabled()||p.alt){if(show)clearSnap();return null}
 const candidates=[];
 for(const o of compiled.curves){
  if(o.c.hidden)continue;
  for(const item of o.fn.landmarks(G.left,G.right)){
   if(abs(item.x-p.x)*G.u>grabRadius(p)*1.6)continue;
   if(finite(item.y))candidates.push({...item,i:o.i,color:o.c.color});
   // An unbounded break has no point on the graph. Pick its projection
   // near the x-axis without creating a value for the function.
   if(!finite(item.y)&&!item.edge?.open.length)candidates.push({...item,y:0,i:o.i,color:o.c.color,excluded:true,projection:true});
   for(const y of item.edge?.open||[])candidates.push({...item,y,i:o.i,color:o.c.color,excluded:true})
  }
 }
 if(S.analysis==='cross'&&!S.hideFeatures){
  for(const pt of cache.features||[]){
   const o=compiled.curves.find(o=>!o.c.hidden&&sameHeight(o.fn(pt.x),pt.y));if(!o)continue;
   candidates.push({x:pt.x,y:pt.y,kinds:new Set(['cross']),i:o.i,color:o.c.color})
  }
 }
 const result=nearestSnap(candidates,key,c=>Math.hypot(c.x-p.x,c.y-p.y)*G.u,grabRadius(p),hold);
 if(show)setSnap(result,key,p.px,p.py);
 return result
}
function snapCalcKey(key,p){
 const raw=snapAbscissa(compiled.f,p.x,key,p),snapped=!!extra.snap;
 const value=key==='h'?raw-S.x0:raw;
 return snapped?value:+value.toFixed(6)
}
function snappedControl(key,v,ev){
 if(rangeFinger===null||!snapEnabled()||rangeAlt||ev.altKey||!G)return v;
 const p={alt:ev.altKey,touch:rangeTouch||mobile(),py:H*.75};
 if(gbEnabled()&&!S.board.lesson&&/(?:^|\.)(?:h|k|a|b|c|m|x[1-5]|y[1-5])$/.test(key)){
  const el=ev.target,n=Math.round(v);
  if(el&&n>=+el.min&&n<=+el.max&&(!/(?:^|\.)(a|b)$/.test(key)||n>0)){
   const width=el.getBoundingClientRect().width||225,span=+el.max- +el.min;
   const stop=Math.min(.14,(p.touch?5:3.5)*span/width);
   if(abs(v-n)<=stop)return n
  }
  return v
 }
 if(key==='t'&&isLocus()&&S.type!=='implicit'){
   p.alt=ev.altKey||rangeAlt;
   return locusTimeStop(v,ev.target?.getBoundingClientRect?.().width||220,p,'parameter')
 }
 if(S.mod==='calc'&&(key==='x0'||key==='h'&&S.type==='diff')){
   const base=key==='h'?S.x0:0;
   return snapAbscissa(compiled.f,v+base,key,p,G,true)-base
 }
 const line=key.match(/^lines\.(\d+)\.x$/);
 if(line&&S.type==='plot'){
   const l=S.lines[+line[1]],f=compiled.curves[l?.i]?.fn;
   if(f){const x=snapAbscissa(f,v,key,p,G,true);if(finite(slope(f,x)))return x;clearSnap()}
 }
 return v
}
function discontinuityText(p){
 return p.edge?.open?.length?L('空心点不属于图像，请选择实心点或附近的曲线','An open endpoint is excluded. Pick a filled point or the curve.'):L('此处无定义','Undefined at this point')
}
