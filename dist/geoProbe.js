'use strict';
// Coordinate inspection is independent of S. Moving the mouse cannot create
// an undo entry, change an equation or reveal intersections of a hidden line.
const geoDist=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
const geoRadius=p=>p?.touch||mobile()?14:9;
const geoNumber=x=>abs(x)<1e-10?0:x;
function geoNormalFoot(p){
 if(S.vertical)return {x:S.c,y:p.y};
 const d=(S.m*p.x+S.c-p.y)/(1+S.m*S.m);
 return {x:p.x-S.m*d,y:p.y+d}
}
function geometryPoints(o){
 const points=[],visible=S.showLine!==false,{a,h,k}=S;
 const add=(x,y,kind,label,curve=false,weight=1)=>{
  if(!finite(x+y))return;
  x=geoNumber(x);y=geoNumber(y);
  const other=points.find(p=>Math.hypot(x-p.x,y-p.y)<1e-9);
  if(other){
   if(!other.kinds.includes(kind))other.kinds.push(kind);
   other.curve||=curve;
   if(weight>other.weight){
    if(weight>=5&&other.kind==='vertex')label+=' · '+L('顶点','Vertex');
    Object.assign(other,{weight,label,kind})
   }
  }else points.push({x,y,kind,kinds:[kind],label,curve,weight})
 };
 const mid=L('弦中点 M','Chord midpoint M'),touch=L('切点 T','Tangency T');
 const directions=[[1,0,'右','Right'],[-1,0,'左','Left'],[0,1,'上','Top'],[0,-1,'下','Bottom']];
 if(S.threeCircles){
  const circles=chordData(S.m,S.c);
  for(const [i,c] of circles.entries()){
   const id=['₁','₂','₃'][i];
   add(c.x,c.y,'center',L('圆心 O','Centre O')+id,false,4);
   for(const [u,v,l,r] of directions)add(c.x+u,c.y+v,'vertex',L(l+'端点',r+' endpoint'),true,2);
   for(const b of circles.slice(i+1))add((c.x+b.x)/2,(c.y+b.y)/2,'contact',L('两圆切点','Circle contact'),true,5);
   if(!visible)continue;
   if(c.length){
    add(...c.u,'intersection',L('交点 A','Intersection A')+id,true,6);
    add(...c.v,'intersection',L('交点 B','Intersection B')+id,true,6);
    add(...c.foot,'midpoint',mid+id,false,3)
   }else if(abs(c.d-1)<1e-9)add(...c.foot,'tangent',touch+id,true,6);
   else if(S.focus)add(...c.foot,'foot',L('垂足 H','Foot H')+id)
  }
  return points
 }
 if(o.par){
  add(h,k,'vertex',L('顶点 V','Vertex V'),true,4);
  if(S.focus){
   add(h-a,k,'directrix',L('准线与对称轴交点','Axis and directrix'));
   for(const s of [-1,1])add(h+a,k+2*s*a,'latus',L('通径端点','Latus rectum endpoint'),true,3)
  }
 }else{
  if(!o.circ||S.focus)add(h,k,'center',o.circ?L('圆心 O','Centre O'):L('中心 O','Centre O'),false,3);
  for(const [u,v,l,r] of directions){
   if(o.hyp&&v)continue;
   add(h+a*u,k+o.r*v,'vertex',o.circ?L(l+'端点',r+' endpoint'):L(l+'顶点',r+' vertex'),true,4)
  }
 }
 if(S.focus&&!o.circ)for(const [i,[x,y]] of o.fs.entries()){
  const id=o.fs.length===1?'':i?'₂':'₁';
  add(x,y,'focus',L('焦点 F','Focus F')+id,false,4)
 }
 const D=o.par?0:-1;
 // Actual x and y intercepts, including translated conics.
 for(const dx of geoRoots(o.A,o.C,o.B*k*k+D))add(h+dx,0,'axis',L('与 x 轴交点','x-intercept'),true);
 for(const dy of geoRoots(o.B,0,o.A*h*h-o.C*h+D))add(0,k+dy,'axis',L('与 y 轴交点','y-intercept'),true);
 if(S.pivot)add(...S.pivot,'fixed',L('定点 P','Fixed point P'),false,5);
 if(S.triangle)add(0,3,'fixed',L('定点 A','Fixed point A'),false,5);
 if(!visible)return points;
 if(S.vertical)add(S.c,0,'lineAxis',L('直线与 x 轴交点','Line x-intercept'));
 else{
  add(0,S.c,'lineAxis',L('直线与 y 轴交点','Line y-intercept'));
  if(abs(S.m)>1e-14)add(-S.c/S.m,0,'lineAxis',L('直线与 x 轴交点','Line x-intercept'))
 }
 if(o.xy.length===2){
  const [p,q]=o.xy;
  add((p.x+q.x)/2,(p.y+q.y)/2,'midpoint',mid,false,2)
 }
 const tangent=o.kind==='相切';
 o.xy.forEach((p,j)=>add(p.x,p.y,tangent?'tangent':'intersection',tangent?touch:L('交点 ','Intersection ')+(p.name||(j?'B':'A')),true,6));
 if(S.triangle&&S.altitude){
  const p=o.xy.find(v=>v.name==='B');
  if(p){const t=(p.x+2*p.y-6)/5;add(p.x-t,p.y-2*t,'foot',L('垂足 H','Foot H'),false,4)}
 }
 if(S.exam==='h23-6'){
  add(0,-2,'fixed',L('定点 P','Fixed point P'),false,5);
  for(const m of [-4+Math.sqrt(15),-4-Math.sqrt(15)]){
   const x=(2+2*m)/(1+m*m);add(x,m*x-2,'tangent',touch,true,6)
  }
 }
 return points
}
function geoRoots(a,b,c){
 if(abs(a)<1e-14)return abs(b)>1e-14?[-c/b]:[];
 const d=b*b-4*a*c,tol=64*Number.EPSILON*(b*b+abs(4*a*c));
 if(d < -tol)return [];
 if(abs(d)<=tol)return [-b/(2*a)];
 const q=-(b+(b<0?-1:1)*Math.sqrt(d))/2;
 return [q/a,c/q]
}
function nearestGeoSpot(p,points,prior=null){
 if(!snapEnabled()||p.alt)return null;
 let pick=null,best=Infinity;
 for(const spot of points){
  const d=geoDist(p,spot)*G.u;
  const held=prior&&geoDist(prior,spot)*G.u<.01;
  if(d>geoRadius(p)*(held?1.43:1))continue;
  const score=held?.72*d:d;
  if(score<best){best=score;pick=spot}
 }
 return pick
}
function geoCurveFoot(p){
 if(!S.threeCircles){
  const q=closestConic(p);return q&&{x:q[0],y:q[1]}
 }
 let near,score=Infinity;
 for(const {x,y} of cache.chords||[]){
  const d=Math.hypot(p.x-x,p.y-y);
  if(d>0&&abs(d-1)<score){score=abs(d-1);near={x:x+(p.x-x)/d,y:y+(p.y-y)/d}}
 }
 return near
}
function inspectGeo(p,o,onlyCurve=false,prior=null){
 const points=geometryPoints(o);
 const point=nearestGeoSpot(p,onlyCurve?points.filter(s=>s.curve):points,prior);
 if(point)return {...point,snapped:true};
 const curve=geoCurveFoot(p),line=S.showLine===false||onlyCurve?null:geoNormalFoot(p);
 const dc=curve?geoDist(p,curve)*G.u:Infinity,dl=line?geoDist(p,line)*G.u:Infinity;
 if(!onlyCurve&&Math.min(dc,dl)>(p.touch||mobile()?19:12))return null;
 const onCurve=dc<=dl,hit=onCurve?curve:line;
 if(!hit)return null;
 return {...hit,kind:onCurve?'curve':'line',label:onlyCurve?L('作切线','Tangent'):onCurve?L('曲线上','Curve'):L('直线上','Line'),curve:onCurve,snapped:false}
}

// The polar of the fixed handle meets the conic at exactly the accessible
// points of tangency. Solve in centred coordinates so verticals need no slope.
function tangenciesThrough(fixed,o){
 const list=[];
 const shapes=S.threeCircles?chordData(S.m,S.c).map(q=>({h:q.x,k:q.y,A:1,B:1,C:0,D:-1})):
  [{h:S.h,k:S.k,A:o.A,B:o.B,C:o.C,D:o.par?0:-1}];
 for(const {h,k,A,B,C,D} of shapes){
  const x=fixed.x-h,y=fixed.y-k,nx=A*x+C/2,ny=B*y,norm=Math.hypot(nx,ny);
  if(norm<1e-12)continue;
  const offset=-(C*x/2+D)/(norm*norm),a=nx*offset,b=ny*offset,u=-ny/norm,v=nx/norm;
  for(const t of geoRoots(A*u*u+B*v*v,2*(A*a*u+B*b*v)+C*u,A*a*a+B*b*b+C*a+D)){
   const X=a+t*u,Y=b+t*v;
   if(!finite(X+Y))continue;
   const dx=-2*B*Y,dy=2*A*X+C,w=Math.hypot(dx,dy);
   if(w<1e-12||S.threeCircles&&abs(dx)<1e-10)continue;
   list.push({x:geoNumber(X+h),y:geoNumber(Y+k),ux:dx/w,uy:dy/w,
     label:L('切点 T','Tangency T'),kind:'tangent',curve:true,snapped:true})
  }
 }
 return list
}
function geoHandleDrag(index){
 const fixed=cache.linePts[1-index],moving=cache.linePts[index],o=conic();
 return {key:'geoControl',fixed,moving,tangencies:tangenciesThrough(fixed,o),
  stops:geometryPoints(o).filter(q=>geoDist(q,fixed)*G.u>6&&q.kind!=='lineAxis'&&q.kind!=='midpoint')}
}
function snapGeoHandle(d,p){
 if(!snapEnabled()||p.alt){clearSnap();d.read=null;return p}
 const point=nearestGeoSpot(p,d.stops,d.read);
 if(point){
  clearSnap();d.read={...point,snapped:true};
  return point
 }
 let best=null,score=Infinity;
 if(geoDist(p,d.fixed)*G.u>28)for(const t of d.tangencies){
  const s=(p.x-d.fixed.x)*t.ux+(p.y-d.fixed.y)*t.uy;
  const projection={x:d.fixed.x+t.ux*s,y:d.fixed.y+t.uy*s};
  const dist=geoDist(projection,p)*G.u;
  const release=d.read===t?1.55:1;
  if(dist<geoRadius(p)*.76*release&&dist<score){score=dist;best={t,projection}}
 }
 d.read=best?.t||null;
 if(best){clearSnap();return best.projection}
 const free=snapPosition(p,d.moving,p,d.key);
 return free.planar?free:p
}
function paintGeoProbe(){
 const pointer=hover||extra.geoTap,prev=cache.geoRead;
 cache.geoRead=null;
 if(!G||!pointer||S.mod!=='geo'||gbEnabled()&&(S.board.lesson||extra.gbPlotPoint||extra.gbBind))return;
 let hit=null;
 if(drag?.moved){
   if(gbEnabled()&&drag.read)hit=drag.read;
   else if(drag.key==='geoControl'||drag.key==='geoTangent')hit=drag.read;
   else if(drag.key==='center'||drag.key==='geoA'||drag.key==='geoB'){
    const h=handles.find(m=>m.key===drag.key);
    if(h)hit={x:h.x,y:h.y,label:drag.key==='center'?L('平移','Shift'):L('轴端点','Endpoint'),kind:'handle'}
   }
 }else if(prefs.coords||S.tool==='tangent'){
   // Recalculate from screen space after a zoom or a pan.
   const p={...pointer,x:G.X(pointer.px),y:G.Y(pointer.py)};
   hit=gbEnabled()?gbInspect(p,S.tool==='tangent',prev):inspectGeo(p,conic(),S.tool==='tangent',prev)
 }
 if(!hit||!finite(hit.x+hit.y))return;
 cache.geoRead=hit;
 if(gbEnabled()&&(drag?.key==='gbNote'||!drag&&gbDraggableTag(pointer)))return;
 const X=G.x(hit.x),Y=G.y(hit.y);
 if(X<0||X>W||Y<0||Y>H)return;
 const hue=hit.snapped?'#00836b':hit.curve?'#2559d7':'#c34d18';
 if(!drag)setCursor(gbEnabled()&&(extra.gbPlotPoint||extra.gbNamePick||extra.gbBind)||S.tool==='tangent'?'crosshair':handleAt(X,Y)?'move':'pointer');
 if(!prefs.coords&&S.tool!=='tangent'&&!drag)return;
 if(prefs.coords&&prefs.axis){
  if(abs(G.cx-X)>10)path(clamp(G.cx,0,W),Y,X,Y,hue+'77',1.2,[4,4]);
  if(abs(G.cy-Y)>10)path(X,clamp(G.cy,0,H),X,Y,hue+'77',1.2,[4,4])
 }
 circ(X,Y,hit.snapped?10.5:8.5,hue+'18','#ffffffdf',3.8);
 circ(X,Y,hit.snapped?10.5:8.5,null,hue,1.9);
 if(!handleAt(X,Y))circ(X,Y,4.5,hue,'#fff',1.6);
 const coords=prefs.coords&&(!gbEnabled()||(hit.kinds?.includes?gbShowPointCoords(hit):S.board.special));
 const body=hit.label+(coords?'  '+pointCanvas(hit,W<500?3:5):'');
 if(!chip(X,Y,body,hue,X>W*.55?'nw':'ne',true)&&coords)chip(X,Y,coordText(hit.x,hit.y,4),hue,'n',true)
}
