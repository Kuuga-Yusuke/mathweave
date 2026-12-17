'use strict';
// A ruler measures a coordinate in world units. It never becomes an auxiliary
// line, a function parameter, or an input to the ordinary intersection list.
const rulerAxes=['y','x'];
const rulerInfo={
 y:{flag:'horizontal',color:'#007e76',label:['水平标尺','Horizontal'],cursor:'ns-resize'},
 x:{flag:'vertical',color:'#7649c5',label:['竖直标尺','Vertical'],cursor:'ew-resize'}
};
function rulerDefaults(){
 const place=(v,span)=>{
   const step=nice(span*.08);
   return clamp(+(Math.round(v/step+1)*step).toPrecision(12),-1e7,1e7)
 };
 return {x:place(S.view.x,G.right-G.left),y:place(S.view.y,G.top-G.bottom),horizontal:false,vertical:false,labels:true}
}
function validateRulers(r){
 if(!r||typeof r!=='object'||Array.isArray(r)||
    !rulerAxes.every(a=>finite(r[a])&&abs(r[a])<=1e7&&typeof r[rulerInfo[a].flag]==='boolean')||
    typeof r.labels!=='boolean')throw Error()
}
const rulerActive=a=>!!S.rulers?.[rulerInfo[a].flag];
const rulerInView=(a,v)=>a==='x'?v>=G.left&&v<=G.right:v>=G.bottom&&v<=G.top;
const rulerLine=(a,c)=>({vertical:a==='x',k:0,c});
function rulerLines(){
 return rulerAxes.filter(rulerActive).map(a=>rulerLine(a,S.rulers[a]))
}
function rulerChange(patch){
 stopMotion();clearSnap();saveUndo();
 S.rulers={...(S.rulers||rulerDefaults()),...patch};
 requestDraw();persist()
}
function rulerLevel(fn,value){
 const {left,right}=G,edges=fn.edges(left,right);
 const height=x=>fn(x)-value;
 // Test whole branches for overlap. Consecutive floating-point samples can
 // be exactly equal on either side of an isolated, very flat extremum.
 const matches=y=>finite(y)&&sameX(y,value);
 const flat=curveParts(fn,left,right,edges,true).filter(({a,b})=>
   [.0917,.232,.443,.614,.768,.947].every(t=>matches(fn(a+(b-a)*t))));
 const covered=x=>flat.some(p=>x>=p.a&&x<=p.b);
 // The limit at a removable gap is estimated from each side. Rounding near
 // a common zero of numerator and denominator can mimic a second root.
 const open=x=>edges.some(e=>abs(e.x-x)<Math.min(.1/G.u,2e-7*Math.max(1,abs(e.x)))&&
   !matches(e.y)&&e.open.some(y=>abs(y-value)<1e-9*Math.max(1,abs(value))));
 if(flat.length===1&&flat[0].a===left&&flat[0].b===right)return {xs:[],overlap:true};
 const xs=[];
 for(const q of fn.landmarks(left,right)){
   if(finite(q.y)&&sameX(q.y,value)&&!covered(q.x)&&!open(q.x))xs.push(q.x)
 }
 const roots=verifiedRoots(height,left,right,clamp(Math.round(W*1.2),850,2000),edges);
 for(const x of roots){
   if(!covered(x)&&!open(x)&&!xs.some(u=>abs(u-x)*G.u<.15))xs.push(x)
 }
 return {xs,overlap:flat.length>0}
}
function rulerIntersections(axis,value){
 const other=axis==='x'?'y':'x',line=rulerLine(axis,value);
 const points=[],overlap=[],gaps=[];
 const view=rulerInView(axis,value);
 const add=(q,name,color)=>{
   if(!locFinite(q)||!rulerInView(other,q[other]))return;
   const along=q[other];
   const point=points.find(p=>abs(p[other]-along)<Math.max(1e-8,.035/G.u));
   if(point){
     if(!point.names.includes(name))point.names.push(name);
     return
   }
   points.push({[axis]:value,[other]:along,names:[name],color})
 };
 if(view){
   const normal=normalLine(line);
   if(isLocus()){
     const slice=(source,graph,end,name,color)=>{
       if(locLineHits(normal,p=>add(p,name,color),source,graph,end))overlap.push(name)
     };
     slice(S,compiled,S.trace?S.t:S.t1,L('曲线','Curve'),colors[0]);
     if(S.reference)slice(S.reference,referenceData(),S.reference.t1,L('参照','Copy'),'#c46120');
     if(S.includePole&&S.type==='polar'&&sameX(poleOrigin()[axis],value))add(poleOrigin(),locusLabel('polePoint'),colors[2])
   }else{
     for(const {i,fn,c,model} of compiled.curves){
       if(c.hidden)continue;
       const name=curveIndex(i);
       for(const e of fn.edges(G.left,G.right)){
         if(axis==='x'&&!sameX(e.x,value))continue;
         const open=e.open.filter(y=>rulerInView('y',y)&&(axis==='x'||abs(y-value)<1e-9*Math.max(1,abs(value))));
         if(open.length)gaps.push({name,x:e.x,open,color:c.color});
         else if(axis==='x'&&!finite(e.y)&&e.kind==='pole')gaps.push({name,x:e.x,open:[]})
       }
       if(axis==='x'){
         add({x:value,y:fn(value)},name,c.color);
         continue
       }
       if(model.kind==='constant'||model.kind==='line'&&model.val('slope')===0){
         const y=fn(0);
         if(finite(y)&&sameX(y,value))overlap.push(name);
         continue
       }
       const level=rulerLevel(fn,value);
       if(level.overlap)overlap.push(name);
       for(const x of level.xs)add({x,y:value},name,c.color)
     }
   }
   for(const [i,l] of (isLocus()?S.lines:plotLines()).entries()){
     const n=normalLine(l);if(!n)continue;
     const name=(l.kind==='tangent'?L('切线','Tangent'):L('直线','Line'))+' '+(i+1);
     const q=planeMeet(normal,n);
     if(q)add(q,name,l.color);
     else if(sameX(n.c,value))overlap.push(name)
   }
 }
 points.sort((a,b)=>a[other]-b[other]);
 return {axis,value,view,points,overlap,gaps}
}
function rulerReadings(){
 if(!S.rulers)return [];
 // A mouse move should not require solving the same level equation. When
 // both rulers are present only the one being dragged needs new roots.
 const sig=[isLocus()?cache.id:cache.rootSig,G.left,G.right,G.bottom,G.top,english,
  S.trace&&S.t,S.mirror,S.includePole,S.lines.map(l=>[l.vertical,l.k,l.c,l.x])].join('|');
 const readings=cache.rulerReadings??={};
 return rulerAxes.filter(rulerActive).map(axis=>{
   const v=S.rulers[axis],old=readings[axis];
   if(old?.sig===sig&&old.value===v)return old;
   return readings[axis]={sig,...rulerIntersections(axis,v)}
 })
}
function rulerStops(axis){
 const stops=[];
 function offer(value,label){
   if(finite(value)&&rulerInView(axis,value))stops.push({value,label})
 }
 if(isLocus()){
   for(const q of locusLandmarks()){
     if(S.trace&&q.times.length&&!q.times.some(v=>v.t<=S.t+1e-10))continue;
     offer(q[axis],q.label)
   }
 }else{
   for(const {fn,c} of compiled.curves){
     if(c.hidden)continue;
     for(const q of fn.landmarks(G.left,G.right)){
       const zero=q.kinds.has('zero');
       let label=snapLabel(q);
       const extremum=['highest','lowest','high','low'].find(k=>q.kinds.has(k));
       if(extremum&&!label.includes(L(...snapLabels[extremum])))label+=' · '+L(...snapLabels[extremum]);
       offer(axis==='y'&&zero?0:q[axis],label);
       // A missing point has a measurable limiting height. Do not add it
       // to the intersection set unless the function has a value there.
       if(axis==='y')for(const y of q.edge?.open||[]){
         const kind=L(...snapLabels[q.edge.kind]);
         const limit=abs(y-Math.round(y))<1e-10?Math.round(y):y;
         offer(limit,kind+L(' · 空心点',' · Open point'))
       }
     }
     if(axis==='y'&&rulerInView('x',0))offer(fn(0),L('纵截距','y-intercept'))
     if(S.window)for(const x of S.window)offer(axis==='x'?x:fn(x),L(...snapLabels.bound))
   }
   for(const q of cache.features||[])offer(q[axis],tr(analysisLabels[S.analysis]));
   // Selecting a different analysis should not take away the intersections
   // of visible functions. Find these only when starting a measurement.
   if(S.analysis!=='cross'&&compiled.curves.length>1){
     if(cache.rulerCrossKey!==cache.rootSig){
       cache.rulerCrosses=getFeatures(compiled.curves.filter(o=>!o.c.hidden),[],'cross');
       cache.rulerCrossKey=cache.rootSig
     }
     for(const q of cache.rulerCrosses)offer(q[axis],L(...snapLabels.cross))
   }
   for(const q of S.marks)offer(q[axis],L(...placementNames.mark))
 }
 for(const other of rulerReadings())if(other.axis!==axis)
   for(const q of other.points)offer(q[axis],L('标尺交点','Ruler intersection'));
 for(const l of isLocus()?S.lines:plotLines()){
   if(l.point&&finite(l.point.y))offer(l.point[axis],L('切点','Tangency point'));
   if(axis==='x'?l.vertical:!l.vertical&&!l.k)offer(l.c,L('辅助线','Guide line'))
 }
 offer(0,L(...placementNames[axis==='x'?'axisY':'axisX']));
 return stops
}
function rulerDown(p){
 const axis=rulerHit(p);
 if(!axis)return;
 closeMotionTag();
 return {key:'ruler',ruler:axis,value:S.rulers[axis],stops:rulerStops(axis)}
}
function dragRuler(d,p){
 const a=d.ruler;
 const raw=clamp(d.value+p[a]-d.start[a],Math.max(-1e7,a==='x'?G.left:G.bottom),Math.min(1e7,a==='x'?G.right:G.top));
 let best=null,cost=Infinity;
 if(snapEnabled()&&!p.alt){
   const offer=(v,label,radius,penalty=0)=>{
     const held=d.held?.value===v,delta=abs(v-raw)*G.u;
     if(delta>radius*(held?1.5:1)||!rulerInView(a,v)||abs(v)>1e7)return;
     const score=delta*(held?.63:1)+penalty;
     if(score<cost){cost=score;best={value:v,label}}
   };
   for(const q of d.stops)offer(q.value,q.label,grabRadius(p));
   const step=G.u>=17?1:nice(40/G.u);
   offer(Math.round(raw/step)*step,step===1?L('整数','Integer'):L('刻度','Tick'),Math.min(grabRadius(p)*.72,step*G.u*.2),1.5)
 }
 d.held=best;
 S.rulers[a]=best?.value??raw;
 setSnap(best?{...best,ruler:a,x:a==='x'?best.value:G.X(W/2),y:a==='y'?best.value:p.y}:null,'ruler:'+a,p.px,p.py)
}
