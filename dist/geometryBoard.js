'use strict';
// Exam diagrams keep their own annotations and parameter constraints.
const gbOriginal=pages.geo,gbPrevious={...actions};
function gbTool(t){
 if(!gbEnabled())return gbPrevious.tool(t);
 clearSnap();stopMotion();closeMotionTag();clearFloat();notice('');
 delete extra.gbStart;delete extra.gbPin;hover=null;
 if(t==='line'||t==='shift'){
  const n=t==='line'?gbRuler():gbShape();
  if(!n)return t==='line'?gbTool('draw'):gbQuick();
  if(gbLocked(n.item))return toast(L('请先解锁图形','Unlock this object first'));
  if(n.model&&n.line)return toast(L('请用原式参数调整直线，或先切换到两点式','Adjust the original parameters or switch to two points'));
  if(n.line)S.showLine=true;n.item.hidden=false;
  gbSelect(n.id,t,true);
  notice(t==='shift'?L('拖动控制点调形，按住 Alt 暂停吸附。','Drag a handle to reshape. Alt bypasses snapping.'):L('拖动一个端点调整直线，另一端保持不动。','Drag one point while the other stays fixed.'),2900);
  return
 }
 if(t==='tangent'){
  if(!gbShape())return toast(L('请先绘制一条曲线','Draw a curve first'));
  S.showLine=true;
  notice(L('点选曲线作切线，可拖动切点。','Pick a curve for its tangent. Drag to move the contact point.'),3300)
 }
 if(t==='draw')notice(L('点两处或拖动绘制直线，按 Esc 取消','Tap twice or drag for a line. Esc cancels.'));
 S.tool=t;paintPanel();requestDraw();persist()
}
Object.assign(actions,{
 tool:gbTool,
 geoShift(){if(!gbEnabled())return gbPrevious.geoShift();gbTool('shift')},
 lockGeo(){if(!gbEnabled())return gbPrevious.lockGeo();gbLock(1)},
 pickGeo(t){if(!gbEnabled())return gbPrevious.pickGeo(t);gbTool(t==='line'?'line':'shift')}
});
function gbSnapLine(fixed,id){
 const targets=gbTargets(id);
 targets.points=targets.points.filter(q=>locDist(q,fixed)*G.u>6);
 const tangencies=targets.nodes.flatMap(n=>n.conic?gbTangents(n.conic,fixed):[]);
 return {key:'geoControl',id,fixed,targets,tangencies}
}
function gbDown(p){
 if(S.board.lesson)return gbLessonDown(p);
 delete extra.gbPin;
 if(S.tool==='draw'){
  const d={key:'gbDraft',targets:gbTargets(null)},point=extra.gbStart?.fixed||gbPlace(d,p,p);
  return {...gbSnapLine({x:point.x,y:point.y},null),key:'gbDraft'}
 }
 if(S.tool==='measure')return;
 if(S.tool==='tangent')return {key:'geoTangent'};
 const h=handleAt(p.px,p.py);
 if(S.tool==='line'&&h&&/^geo[01]$/.test(h.key)){
  const i=+h.key.at(-1);
  return {...gbSnapLine(cache.linePts[1-i],gbRuler().id),moving:cache.linePts[i]}
 }
 if(S.tool!=='shift')return;
 const n=gbShape();if(!n||gbLocked(n.item)||!gbVisible(n.item))return;
 const o=n.conic,m=n.model,origin=m?.roles.dx?{x:m.val('dx'),y:m.val('dy')}:o?{x:o.h,y:o.k}:null;
 let key=h?.key,base=h,axis;
 if(!key){
  if(n.symbolic||gbNear(p,cache.gb.nodes,p.touch?14:8,n.id)?.id!==n.id||!origin||n.item.form||n.model&&n.data.level!==0&&!m.roles.dx)return;
  key='center';base=origin
 }
 if(key==='geoA')axis=[o.c,o.s];
 if(key==='geoB')axis=[-o.s,o.c];
 if(key==='gbSX')axis=[1,0];
 if(key==='gbSY')axis=[0,1];
 return {key,id:n.id,base,axis,origin,targets:gbTargets(n.id,base,axis),initial:o}
}
function gbChangeGeometry(n,d,p){
 const {base,initial:o,origin,key}=d,v=n.data,m=n.model;
 const raw={x:base.x+p.x-d.start.x,y:base.y+p.y-d.start.y};
 const q=gbPlace(d,p,raw);
 const number=t=>d.read||q.planar?t:+t.toFixed(6);
 if(key.startsWith('gbGiven')){
  const k=key.at(-1);
  n.item.args['x'+k]=number(q.x);n.item.args['y'+k]=number(q.y);gbRefresh(n);return
 }
 if(key==='center'){
  if(m){
   if(m.roles.dx){m.assign('dx',number(q.x));m.assign('dy',number(q.y))}
   else{m.assign('cx',number(q.x));m.assign('cy',number(q.y))}
  }else{v.h=number(q.x);v.k=number(q.y)}
 }else if(key==='gbSX'||key==='gbSY'){
  const x=key==='gbSX',scale=Math.min(2.2,118/G.u);
  m.assign(x?'stretchX':'stretchY',Math.max(.05,number(abs(x?q.x-origin.x:q.y-origin.y)/scale)))
 }else{
  const a=key==='geoA',length=Math.max(.01,number(abs(a?o.local(q).x:o.local(q).y)));
  if(m)m.assign(a?(o.circ?'radius':o.par?'focal':'axisA'):'axisB',length);
  else v[a?'a':'b']=length
 }
 gbRefresh(n);gbSyncArgs(n)
}
function gbSetTangent(p,d){
 const hit=gbInspect(p,true,d?.read);
 if(!hit)return;
 const n=gbNode(hit.id),grad=n.conic?n.conic.grad(hit):locGrad(hit,n.field);
 if(!locFinite(grad)||Math.hypot(grad.x,grad.y)<1e-10)return;
 const g=locUnit(grad);
 const l=abs(g.y)<1e-10?{vertical:true,c:hit.x,k:0}:{k:-g.x/g.y,c:hit.y+g.x*hit.x/g.y};
 if(!finite(l.c+l.k)||abs(l.k)>1e7)return;
 const b=S.board;
 let line=gbRuler();
 if(!line||gbLocked(line.item)||line.model||!gbVisible(line.item)){
  if(b.items.length>=48)return;
  const item=gbInsert(gbLineData(l),{},false);
  line={item,id:item.id,data:item,prefix:gbPath(item)};
  compiled.gb.push(line)
 }
 gbAssignLine(line,l);delete line.item.clipTo;gbRefresh(line);gbSyncArgs(line);
 if(d)d.read=hit;
 b.selected=b.line=line.id;b.curve=n.id;S.showLine=true;return true
}
function gbSecondPoint(d,p){
 if(locDist(p,d.fixed)*G.u<6)return;
 const q=gbPlace(d,p,p);
 if(locDist(q,d.fixed)*G.u<6)return;
 const t={x:q.x,y:q.y};
 if(!d.read&&!p.alt&&snapEnabled()&&abs(t.x-d.fixed.x)*G.u<3)t.x=d.fixed.x;
 const line=planeLine(d.fixed,t);
 if(!line||!finite(line.k+line.c)||Math.max(abs(line.k),abs(line.c))>1e7)return;
 d.last=t;d.line=line;
 return line
}
function gbDrag(d,p){
 if(S.board.lesson)return gbLessonDrag(d,p);
 if(d.key==='geoTangent')gbSetTangent(p,d);
 else if(d.key==='geoControl'||d.key==='gbDraft'){
  const line=gbSecondPoint(d,p);
  if(line&&d.key==='geoControl'){
   const node=gbNode(d.id);
   if(S.board.selected!==d.id){S.board.selected=d.id;paintPanel()}
   gbAssignLine(node,line,[d.fixed,d.last]);gbRefresh(node);gbSyncArgs(node)
  }
 }else{
  const n=gbNode(d.id);if(!n)return;
  gbChangeGeometry(n,d,p)
 }
 updateRanges()
}
function gbDrawDraft(){
 if(S.tool!=='draw')return;
 const d=drag?.key==='gbDraft'&&drag.moved?drag:extra.gbStart;
 if(!d)return;
 if(d===extra.gbStart&&hover&&!drag)gbSecondPoint(d,hover);
 const a=d.fixed,b=d.last;
 if(!a)return;
 if(d.line)straight(d.line.vertical?Infinity:d.line.k,d.line.c,'#4466a0',1.6,[6,4]);
 if(b){segment(a.x,a.y,b.x,b.y,'#305fca',2.8);graphDot(b.x,b.y,'#305fca')}
 graphDot(a.x,a.y,'#305fca','P','nw',true)
}
function gbCommitLine(d,save){
 if(!d.line)return;
 if(S.board.items.length>=48)return toast(L('画板已满','Board full'));
 if(save)saveUndo();
 const b=S.board,m=b.measure;
 const it=gbInsert(gbLineData(d.line,[d.fixed,d.last]));
 if(m&&m.ids.length<2){
  m.ids.push(it.id);
  if(m.ids.length<2)S.tool='draw'
 }
 render(true);flashMath('geoLine',d.last)
}
function gbUp(d){
 if(S.board.lesson){updateRanges();return}
 if(d.kind!=='item')return;
 if(d.key==='gbDraft'){gbCommitLine(d,false);return}
 paintPanel();requestDraw()
}
function gbClick(p){
 if(S.board.lesson)return;
 if(S.tool==='measure'){
  const line=gbNear(p,gbMeasureLines(),p.touch?18:12);
  if(line)gbMeasureSelect(line.id);return
 }
 if(S.tool==='draw'){
  if(extra.gbStart){
   if(gbSecondPoint(extra.gbStart,p))gbCommitLine(extra.gbStart,true);
   else toast(L('请选择另一个点','Choose a different point'))
  }else{
   const d={key:'gbDraft',targets:gbTargets(null)},q=gbPlace(d,p,p);
   extra.gbStart={...gbSnapLine({x:q.x,y:q.y},null),key:'gbDraft'};
   notice(L('再点一处确定直线','Pick a second point'))
  }
  return
 }
 if(S.tool==='tangent'){
  saveUndo();
  if(gbSetTangent(p)){render();flashMath('geoLine',p)}
  else toast(L('此处没有可确定的切线','No unique tangent here'));
  return
 }
 const near=gbNear(p,cache.gb.nodes,p.touch?17:11,S.board.selected);
 // At a crossing, repeat taps on the same spot cycle through the curves.
 let hit=near||gbInspect(p);
 if(near){
  const radius=locDist(near,p)*G.u+(p.touch?1.6:.7);
  const tied=cache.gb.nodes.filter(n=>gbNear(p,[n],radius));
  const i=tied.findIndex(n=>n.id===S.board.selected);
  if(i>=0&&tied.length>1)hit={...hit,id:tied[(i+1)%tied.length].id}
 }
 if(hit){
  const node=gbNode(hit.id);
  if(node){
   gbSelect(node.id,node.model&&node.line?'pan':undefined,true);
   beginTag(node.line?'geoLine':'geoShape',p)
  }
 }
 if(p.touch)extra.geoTap=p
}
const gbModule={
 prepare:gbPrepare,panel:gbPanel,draw:gbDraw,down:gbDown,drag:gbDrag,up:gbUp,click:gbClick,
 caption:()=>L('解析几何','Geometry')+' · '+(gbCurrent()?gbName(gbCurrent()):L('画板','Board')),
 spec:()=>({gb:true,vars:'xy'+params,label:'',placeholder:'x²+y²+2ax−4ay−10a=0',
  hint:L('输入含 x 或 y 的方程，字母参数会自动生成滑块。按 Shift + Enter 换行，可批量绘图。','Use x or y. Parameters become sliders. Shift + Enter starts another equation.')})
};
pages.geo=Object.fromEntries(Object.keys(gbModule).map(k=>[k,(...args)=>(gbEnabled()?gbModule:gbOriginal)[k]?.(...args)]));
