'use strict';
// Exam diagrams keep their own annotations and parameter constraints.
const gbOriginal=pages.geo,gbPrevious={...actions};
function gbTool(t){
 if(!gbEnabled())return gbPrevious.tool(t);
 clearSnap();stopMotion();closeMotionTag();clearFloat();notice('');
 delete extra.gbBind;delete extra.gbStart;delete extra.gbPin;delete extra.gbNamePick;delete extra.gbPlotPoint;hover=null;
 if(t==='line'||t==='shift'){
  const n=t==='line'?gbRuler():gbShape();
  if(!n)return t==='line'?gbTool('draw'):gbQuick();
  if(gbLocked(n.item))return toast(L('请先解锁图形','Unlock this object first'));
  if(n.item.binding){gbSelect(n.id,'pan',true);return toast(L('请移动绑定的点或原图形，也可先解除绑定。','Adjust a source or detach the line first.'))}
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
 if(t==='draw')notice(gbDrawHint());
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
// Keep the focal axis fixed. For a standard conic the centre and e are
// invariant, so moving one focus rescales the two axes together.
function gbFocusSize(o,base,q){
 const x=base.x-o.h,y=base.y-o.k;
 const scale=(x*(q.x-o.h)+y*(q.y-o.k))/(x*x+y*y);
 if(!finite(scale)||Math.min(o.a,o.b)*scale<.01||Math.max(o.a,o.b)*scale>1e7)return;
 return {a:o.a*scale,b:o.b*scale}
}
function gbGivenAxis(n,key){
 const {form,args}=n.item;
 if(['foci','eccFoci','focusPoint','vertexFocus'].includes(form)&&key!=='gbGiven3'){
  const x=args.x2-args.x1,y=args.y2-args.y1;
  if(x||y)return [x,y]
 }
 if(form==='directrix'||form==='eccLine')return [args.A,args.B]
}
function gbFocusEditable(n){
 return n?.conic?.fs.length&&n.data.focus&&!n.model&&(!n.item.form||n.item.form==='eccAxes')&&!gbLocked(n.item)&&gbVisible(n.item)
}
function gbFocusDrag(p,handle){
 let best=handle?Math.hypot(handle.px-p.px,handle.py-p.py)+.001:p.touch?18:11,match;
 for(const n of cache.gb.nodes){
  if(!gbFocusEditable(n))continue;
  const o=n.conic;
  for(const [i,f] of o.fs.entries()){
   const distance=locDist(f,p)*G.u-(n.id===S.board.curve?0.2:0);
   if(distance>=best)continue;
   best=distance;match={key:'gbFocus'+i,base:f,origin:{x:o.h,y:o.k},initial:o,id:n.id}
  }
 }
 if(!match)return;
 const {base,origin}=match;
 match.axis=[base.x-origin.x,base.y-origin.y];
 match.targets=gbTargets(match.id,base,match.axis);
 return match
}
function gbMoveFocus(n,d,q){
 const size=gbFocusSize(d.initial,d.base,q);
 if(!size){clearSnap();d.read=null;return}
 Object.assign(n.data,size);
 if(S.board.selected!==n.id||S.tool!=='shift'){
  S.board.selected=S.board.curve=n.id;S.tool='shift';paintPanel()
 }
 extra.gbPicked=n.id;gbRefresh(n);gbSyncArgs(n)
}
function gbDown(p){
 if(extra.gbNamePick||extra.gbPlotPoint||extra.gbBind)return;
 const note=gbDraggableTag(p);if(note)return {key:'gbNote',note};
 if(S.board.lesson)return gbLessonDown(p);
 delete extra.gbPin;
 if(S.tool==='draw'){
  const d={key:'gbDraft',targets:gbTargets(null)},point=extra.gbStart?.fixed||gbPlace(d,p,p);
  return {...gbSnapLine({x:point.x,y:point.y},null),key:'gbDraft',loose:extra.gbStart?.loose||p.alt||!snapEnabled(),
   firstSnap:extra.gbStart?.firstSnap||point.key||extra.gbStart?.pinned,
   pinned:extra.gbStart?.pinned??(point.key?gbPinAt(point):null)}
 }
 if(S.tool==='measure')return;
 if(S.tool==='tangent')return gbStartTangent(p);
 const probe=gbProbeAt(p);if(probe)return probe;
 const h=handleAt(p.px,p.py);
 const example=gbCaseNode()?.info;
 if(example?.hits.length===2&&gbVisible(example.line.item)&&!gbLocked(example.line.item)){
  const q=example.hits.find(q=>locDist(p,q)*G.u<(p.touch?20:11));
  if(q)return gbTurningLine(example.line,q)
 }
 if(S.tool==='line'){const grip=gbInterceptDrag(p);if(grip)return grip}
 if(S.tool==='line'&&h&&/^geo[01]$/.test(h.key)){
  const i=+h.key.at(-1);
  const n=gbRuler(),fixed=cache.linePts[1-i];
  if(n.item.pins?.[i]){
   const point=gbNode(n.item.pins[i]);
   if(gbVisible(point.item)&&!gbLocked(point.item))return gbMovingPoint(point);
   return
  }
  if(n.item.form==='normal'||n.item.form==='pointSlope')return gbTurningLine(n,cache.linePts[i]);
  const pinned=n.item.ends?.findIndex(q=>locDist(fixed,q)<1e-7);
  return {...gbSnapLine(fixed,n.id),movingIndex:i,moving:cache.linePts[i],pinned:n.item.pins?.[pinned]??gbPinAt(fixed)}
 }
 const fixed=gbFixedAt(p);
 if(fixed&&!gbLocked(fixed.item)&&(!h||fixed.id===S.board.selected)){
  return gbMovingPoint(fixed)
 }
 if(!h||h.key==='center'){
  const centre=gbCentreDrag(p);if(centre)return centre
 }
 const focus=gbFocusDrag(p,h);if(focus)return focus;
 if(S.tool!=='shift')return;
 const n=gbShape();if(!n||gbLocked(n.item)||!gbVisible(n.item))return;
 const o=n.conic,m=n.model,origin=m?.roles.dx?{x:m.val('dx'),y:m.val('dy')}:o?{x:o.h,y:o.k}:null;
 let key=h?.key,base=h,axis;
 if(!key){
  if(n.symbolic||gbNear(p,cache.gb.nodes,p.touch?14:8,n.id)?.id!==n.id||!origin||n.model&&n.data.level!==0&&!m.roles.dx)return;
  key='center';base=origin
 }
 if(key.startsWith('gbGiven'))axis=gbGivenAxis(n,key);
 if(key==='geoA'||key==='geoA2')axis=[o.c,o.s];
 if(key==='geoB'||key==='geoB2')axis=[-o.s,o.c];
 if(key==='gbSX')axis=[1,0];
 if(key==='gbSY')axis=[0,1];
 return {key,id:n.id,base,axis,origin,targets:gbTargets(n.id,base,axis),initial:o}
}
function gbChangeGeometry(n,d,p){
 const {base,initial:o,origin,key}=d,v=n.data,m=n.model;
 const raw={x:base.x+p.x-d.start.x,y:base.y+p.y-d.start.y};
 const q=gbPlace(d,p,raw);
 if(key.startsWith('gbFocus'))return gbMoveFocus(n,d,q);
 const number=t=>d.read||q.planar?t:+t.toFixed(6);
 if(key.startsWith('gbGiven')){
  const k=key.at(-1);
  n.item.args['x'+k]=number(q.x);n.item.args['y'+k]=number(q.y);gbRefresh(n);return
 }
 if(key==='center'){
  if(S.board.selected!==n.id||S.tool!=='shift'){
   S.board.selected=S.board.curve=n.id;S.tool='shift';paintPanel()
  }
  extra.gbPicked=n.id;
  if(gbTranslation(n,d,{x:number(q.x),y:number(q.y)}))return;
  if(m){
   if(m.roles.dx){m.assign('dx',number(q.x));m.assign('dy',number(q.y))}
   else{m.assign('cx',number(q.x));m.assign('cy',number(q.y))}
  }else{v.h=number(q.x);v.k=number(q.y)}
 }else if(key==='gbSX'||key==='gbSY'){
  const x=key==='gbSX',scale=Math.min(2.2,118/G.u);
  m.assign(x?'stretchX':'stretchY',Math.max(.05,number(abs(x?q.x-origin.x:q.y-origin.y)/scale)))
 }else{
  const a=key==='geoA'||key==='geoA2',length=Math.max(.01,number(abs(a?o.local(q).x:o.local(q).y)));
  if(m)m.assign(a?(o.circ?'radius':o.par?'focal':'axisA'):'axisB',length);
  else v[a?'a':'b']=length
 }
 gbRefresh(n);gbSyncArgs(n)
}
// A tangent owns its own line. One gesture updates one object, even if
// the cursor crosses another contact or a second curve during a drag.
function gbStartTangent(p){
 const near=cache.gb.pairs.filter(({a,b,visible})=>b.item.tangentTo===a.id&&!gbLocked(b.item)&&
  visible.some(t=>t.tangent&&locDist(t,p)*G.u<geoRadius(p)*1.3));
 const on=near.find(t=>t.b.id===S.board.selected)||near.at(-1);
 return {key:'geoTangent',id:on?.b.id,source:on?.a.id}
}
function gbSetTangent(p,d={}){
 let hit=gbInspect(p,true,d.read);
 if(d.source&&hit?.id!==d.source)hit=gbNear(p,[gbNode(d.source)],Infinity);
 if(!hit)return;
 const n=gbNode(hit.id),grad=n.conic?n.conic.grad(hit):locGrad(hit,n.field);
 if(!locFinite(grad)||Math.hypot(grad.x,grad.y)<1e-10)return;
 const g=locUnit(grad);
 const l=abs(g.y)<1e-10?{vertical:true,c:hit.x,k:0}:{k:-g.x/g.y,c:hit.y+g.x*hit.x/g.y};
 if(!finite(l.c+l.k)||Math.max(abs(l.c),abs(l.k))>1e7)return;
 const b=S.board;
 let line=gbNode(d.id);
 if(!line){
  if(b.items.length>=48)return false;
  // The original example line used to share S.m and S.c. Give it local
  // parameters before the legacy single-line readout follows the tangent.
  const original=gbNode(2);
  if(original&&!original.item.local){
   Object.assign(original.item,{local:true,...gbLineData(original.line)});
   original.data=original.item;original.prefix=gbItemPath(original.item)
  }
  const item=gbInsert(gbLineData(l),{tangentTo:n.id},false);
  line={item,id:item.id,data:item,prefix:gbPath(item)};
  compiled.gb.push(line);d.id=line.id
 }
 d.source=n.id;d.read=hit;
 gbAssignLine(line,l);gbRefresh(line);
 Object.assign(S,{vertical:line.data.vertical,m:line.data.m,c:line.data.c});
 b.selected=b.line=line.id;b.curve=n.id;S.showLine=true;
 return true
}
function gbSecondPoint(d,p){
 if(locDist(p,d.fixed)*G.u<6)return;
 const q=gbPlace(d,p,p);
 if(locDist(q,d.fixed)*G.u<6)return;
 const t={x:q.x,y:q.y};
 gbSnapDirection(d,p,t);
 const line=planeLine(d.fixed,t);
 if(!line||!finite(line.k+line.c)||Math.max(abs(line.k),abs(line.c))>1e7)return;
 d.last=t;d.line=line;d.unbound=p.alt||!snapEnabled();
 return line
}
function gbDrag(d,p){
 if(d.key==='gbNote')return gbMoveTag(d,p);
 if(S.board.lesson)return gbLessonDrag(d,p);
 if(d.key==='geoTangent'){
  if(gbSetTangent(p,d)===false&&!d.full){d.full=true;toast(L('画板已满','Board full'))}
 }
 else if(d.key==='geoControl'||d.key==='gbDraft'){
  if(d.pivot){gbTurnAround(d,p);updateRanges();return}
  const line=gbSecondPoint(d,p);
  if(line&&d.key==='geoControl'){
   const node=gbNode(d.id);
   if(S.board.selected!==d.id){S.board.selected=d.id;paintPanel()}
   delete node.item.tangentTo;
   const before=gbMethod(node);
   gbAssignLine(node,line,gbHandleOrder(d,d.fixed,d.last));gbRefresh(node);gbSyncArgs(node);
   gbTrackLineForm(node);
   if(before!==gbMethod(node))paintPanel();
   if(!node.item.form)gbSetPins(node.item,gbHandleOrder(d,d.pinned||null,gbPinAt(d.last)))
  }
 }else{
  const n=gbNode(d.id);if(!n)return;
  if(d.key==='gbDemo')gbMoveProbe(n,d,p);else if(d.key==='gbFixed')gbDragFixed(n,d,p);else if(d.key==='gbIntercept')gbMoveIntercept(n,d,p);else gbChangeGeometry(n,d,p)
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
 graphDot(a.x,a.y,'#305fca','',null,true);
 const pair=gbDraftPair(d);
 if(pair){
  const labels=pair.map(t=>gbSourceLabel(t.ref,t.key));
  chip(G.x(b.x),G.y(b.y),labels.join(' · ')+L('  自动绑定','  • Bind'),'#067966','ne',true)
 }
}
function gbCommitLine(d,save){
 if(!d.line)return;
 if(S.board.items.length>=48)return toast(L('画板已满','Board full'));
 if(save)saveUndo();
 const b=S.board,m=b.measure;
 // Bind only actual point snaps. A grid tick, a nearby curve or a
 // tangent direction cannot silently turn a free line into a dependency.
 const pins=[d.pinned||null,d.read?.key?gbPinAt(d.last):null];
 // Two fixed pins retain their original point-editing and deletion behaviour.
 const pair=!pins.every(Boolean)&&gbDraftPair(d);
 const it=gbInsert(pair?gbBindData(pair):gbLineData(d.line,[d.fixed,d.last]));
 if(pair)S.tool='pan';else gbSetPins(it,pins);
 if(m&&m.ids.length<2){
  m.ids.push(it.id);
  if(m.ids.length<2)S.tool='draw'
 }
 render(true);extra.gbPicked=it.id;flashMath('geoLine',d.last);
 if(pair)notice(L('已绑定两点。选中直线可切换重合点的来源或解除绑定。','Bound to both points. Select the line to change a source or detach.'),3200)
}
function gbUp(d){
 if(d.key==='gbNote'){requestDraw();return}
 if(S.board.lesson){updateRanges();return}
 if(d.kind!=='item')return;
 if(d.key==='gbDraft'){gbCommitLine(d,false);return}
 if(d.key==='geoTangent'&&d.read){render();extra.gbPicked=d.id;return}
 paintPanel();requestDraw()
}
function gbClick(p){
 if(extra.gbBind)return gbBindClick(p);
 if(extra.gbPlotPoint){
  const q=gbPlacementTarget(p);
  if(extra.gbPlotPoint.curve)return gbClickJoinPoint(q);
  return gbAddPoint(extra.gbPlotPoint.name,q)
 }
 if(gbClickNote(p))return;
 if(p.touch&&!['draw','tangent','measure'].includes(S.tool)){
  const prev=extra.gbLastTap,now=performance.now();
  if(prev&&now-prev.time<400&&Math.hypot(p.px-prev.px,p.py-prev.py)<18&&gbDoubleClick(p)){
   delete extra.gbLastTap;return
  }
  extra.gbLastTap={time:now,px:p.px,py:p.py}
 }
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
   extra.gbStart={...gbSnapLine({x:q.x,y:q.y},null),key:'gbDraft',firstSnap:q.key,loose:p.alt||!snapEnabled(),pinned:q.key?gbPinAt(q):null};
   notice(q.key?L('再吸附到一个特殊点即可绑定。按住 Alt 可跳过吸附。','Snap to a second point to bind. Hold Alt to bypass snapping.'):L('再点一处确定直线','Pick a second point'))
  }
  return
 }
 if(S.tool==='tangent'){
  const q=gbNear(p,cache.gb.nodes,p.touch?14:8);
  if(q&&!q.curve&&!gbNear(p,cache.gb.nodes.filter(n=>!n.line),p.touch?16:10)){gbSelect(q.id);return}
  const d=gbStartTangent(p);
  if(d.id){gbSelect(d.id,'tangent');return}
  if(S.board.items.length>=48)return toast(L('画板已满','Board full'));
  const before=structuredClone(S);
  if(gbSetTangent(p,d)){
   saveUndo(before);render();extra.gbPicked=d.id;flashMath('geoLine',p)
  }else toast(L('此处没有可确定的切线','No unique tangent here'));
  return
 }
 delete extra.gbPicked;
 const fixed=gbFixedAt(p);if(fixed)return gbSelect(fixed.id,'pan',true);
 const near=gbNear(p,cache.gb.nodes.concat(cache.gb.aux),p.touch?17:11,S.board.selected);
 if(near?.id<-2)return gbSelect(gbPartOwner(near.id),'pan',true);
 // At a crossing, repeat taps on the same spot cycle through the curves.
 let hit=near||gbInspect(p);
 if(near){
  const radius=locDist(near,p)*G.u+(p.touch?1.6:.7);
  const tied=cache.gb.nodes.filter(n=>gbNear(p,[n],radius));
  const i=tied.findIndex(n=>n.id===S.board.selected);
  if(i>=0&&tied.length>1)hit={...hit,id:tied[(i+1)%tied.length].id}
 }
 if(hit){
  const node=gbNode(gbPartOwner(hit.id));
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
