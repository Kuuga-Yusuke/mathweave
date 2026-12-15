'use strict';
// World coordinates determine the result. Pixel distances determine how it feels.
// The release band is a little wider than the entry band. No timers or delayed
// motion are needed, even for a drag through several integer coordinates.
const placementNames={
 origin:['原点','Origin'],axisX:['x 轴','x-axis'],axisY:['y 轴','y-axis'],
 integerX:['整数横坐标','Integer x'],integerY:['整数纵坐标','Integer y'],
 integerXY:['整数坐标','Integer point'],guide:['直线','Line'],
 guideCross:['两线交点','Line intersection'],axisMeet:['直线与坐标轴交点','Axis intersection'],
 guideTangent:['相切','Tangency'],mark:['标记点','Marked point']
};
Object.assign(snapLabels,placementNames);
function planeLine(a,b){
 const dx=b.x-a.x,dy=b.y-a.y;
 if(!finite(dx+dy)||Math.hypot(dx,dy)<1e-10)return null;
 const vertical=abs(dx)<1e-10*Math.max(1,abs(dy)),k=vertical?0:dy/dx;
 return {vertical,k,c:vertical?a.x:a.y-k*a.x}
}
function normalLine(line){
 if(!line||!finite(line.c)||!line.vertical&&!finite(line.k))return null;
 const n=Math.hypot(line.k,1);
 return line.vertical?{nx:1,ny:0,c:line.c}:{nx:-line.k/n,ny:1/n,c:line.c/n}
}
function planeMeet(a,b){
 const t=a.nx*b.ny-a.ny*b.nx;
 if(abs(t)<1e-10)return null;
 return {x:(a.c*b.ny-a.ny*b.c)/t,y:(a.nx*b.c-a.c*b.nx)/t}
}
function lineFoot(q,l){
 const d=q.x*l.nx+q.y*l.ny-l.c;
 return {x:q.x-l.nx*d,y:q.y-l.ny*d}
}
function guideLines(skip=-1){
 let list=[];
 if(S.type==='plot'){
   for(const o of compiled.curves){
    if(o.i===skip||o.c.hidden||o.model.kind!=='line')continue;
    const c=o.fn(0),k=o.fn(1)-c;
    if(finite(c+k))list.push({k,c})
   }
   for(const l of plotLines())if(l.kind!=='tangent'||l.i!==skip)list.push(l)
 }else if(S.mod==='geo'&&S.showLine!==false&&!S.threeCircles)list.push({k:S.m,c:S.c,vertical:S.vertical});
 else if(isLocus())list=(S.lines||[]).filter((_,i)=>i!==skip);
 return list.filter(l=>normalLine(l))
}
// Tangents through the intercept of a straight-line graph. Root finding
// is done at pointer-down, never on every mouse event.
function cartesianTangencies(fixed,skip){
 const targets=[];
 for(const {i,fn,c,model} of compiled.curves){
  if(i===skip||c.hidden||model.kind==='line')continue;
  const error=x=>fn(x)-fixed.y-slope(fn,x)*(x-fixed.x);
  for(const x of roots(error,G.left,G.right,620)){
   const y=fn(x),k=slope(fn,x),factor=Math.hypot(1,k);
   if(!finite(y+k)||y<G.bottom||y>G.top||abs(error(x))*G.u/factor>.005)continue;
   if(targets.length>=80)return targets;
   targets.push({x,y,dir:{x:1/factor,y:k/factor}})
  }
 }
 return targets
}
function placementPoint(x,y,kind,label){
 return {x:abs(x)<1e-12?0:x,y:abs(y)<1e-12?0:y,kind,kinds:new Set([kind]),label:label||L(...(placementNames[kind]||placementNames.mark)),planar:true}
}
function snapPosition(p,base,raw,key,{axis=null,lines=[],points=[],quiet=false,hold=true}={}){
 const stop=()=>{if(!quiet)clearSnap();return raw};
 if(!G||!snapEnabled()||p.alt||!finite(raw.x+raw.y))return stop();
 const px=G.u,wide=p.touch||mobile(),reach=wide?11:7.5;
 const tick=Math.min(wide?6.5:4.25,px*.135);
 const old=hold&&extra.snap?.key===key?extra.snap.point:null;
 const dir=axis==='x'?[1,0]:axis==='y'?[0,1]:Array.isArray(axis)?axis:null;
 const length=dir&&Math.hypot(...dir);
 const rail=length?{nx:-dir[1]/length,ny:dir[0]/length,c:(-dir[1]*base.x+dir[0]*base.y)/length}:null;
 const q=rail?lineFoot(raw,rail):raw;
 const miss=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)*px;
 const kept=(n,k)=>old&&abs(old[k]-n)<1e-9?1.55:1;
 const available=(value,k,limit)=>abs(q[k]-value)*px<=limit*kept(value,k);
 const testX=!dir||abs(dir[0])>1e-8,testY=!dir||abs(dir[1])>1e-8;
 let best=null,score=Infinity;
 function offer(v,kind,radius,rank,label){
  if(!v||!finite(v.x+v.y))return;
  if(rail&&abs(rail.nx*v.x+rail.ny*v.y-rail.c)*px>.001)return;
  const active=old?.kind===kind&&miss(v,old)<1e-4,d=miss(v,q);
  if(d>radius*(active?1.48:1))return;
  const cost=d*(active?.63:1)+rank;
  if(cost<score){
   best=placementPoint(v.x,v.y,kind,label);score=cost
  }
 }
 const axisX={nx:0,ny:1,c:0},axisY={nx:1,ny:0,c:0};
 offer({x:0,y:0},'origin',reach*1.15,-10);
 for(const pt of points)offer(pt,pt.kind||'mark',reach,-4,pt.label);
 const guides=[];
 for(const line of lines){
  const l=normalLine(line);if(!l)continue;
  const foot=lineFoot(q,l);if(miss(foot,q)>reach*1.7)continue;
  for(const earlier of guides)offer(planeMeet(l,earlier),'guideCross',reach,-5);
  guides.push(l);
  offer(planeMeet(l,axisX),'axisMeet',reach,-5);
  offer(planeMeet(l,axisY),'axisMeet',reach,-5);
  const v=rail?planeMeet(l,rail):foot;
  offer(v,'guide',reach*.9*(old?.kind==='guide'?1.28:1),-.2);
  if(!rail&&tick>=2){
   for(const near of [{...axisY,c:Math.round(q.x)},{...axisX,c:Math.round(q.y)}]){
    const exact=planeMeet(l,near);if(!exact||miss(exact,foot)>tick*1.1)continue;
    offer(exact,'guide',reach*.96,-2)
   }
  }
 }
 if(rail){
  if(testX)offer(planeMeet(rail,axisY),'axisY',reach,0);
  if(testY)offer(planeMeet(rail,axisX),'axisX',reach,0);
  if(tick>=2){
   if(testX)offer(planeMeet(rail,{...axisY,c:Math.round(q.x)}),'integerX',tick,reach+1);
   if(testY)offer(planeMeet(rail,{...axisX,c:Math.round(q.y)}),'integerY',tick,reach+1)
  }
 }else{
  const xAxis=available(0,'y',reach),yAxis=available(0,'x',reach);
  const intX=tick>=2&&available(Math.round(q.x),'x',tick);
  const intY=tick>=2&&available(Math.round(q.y),'y',tick);
  if(xAxis||yAxis||intX||intY){
   const x=yAxis?0:intX?Math.round(q.x):q.x,y=xAxis?0:intY?Math.round(q.y):q.y;
   const kind=x===0&&y===0?'origin':xAxis?'axisX':yAxis?'axisY':intX&&intY?'integerXY':intX?'integerX':'integerY';
   const two=Number.isInteger(x)&&Number.isInteger(y);
   offer({x,y},kind,Math.hypot(xAxis||yAxis?reach:tick,tick)*1.6,xAxis||yAxis?two?-3:0:two?2:reach+1)
  }
 }
 if(!quiet)setSnap(best,key,p.px,p.py);
 return best||q
}
function snappedShift(d,p,base,settings={}){
 const dx=p.x-d.start.x,dy=p.y-d.start.y;
 if(!p.shift)d.lockAxis=null;else d.lockAxis??=abs(dx)>=abs(dy)?'x':'y';
 const axis=settings.axis||d.lockAxis;
 const q={x:base.x+(axis==='y'?0:dx),y:base.y+(axis==='x'?0:dy)};
 const hit=snapPosition(p,base,q,d.key,{...settings,axis});
 const clean=x=>hit.planar?x:+x.toFixed(5);
 d.constraint=axis;
 return {dx:clean(hit.x-base.x),dy:clean(hit.y-base.y),hit}
}
function placementGuides(pt){
 if(!pt.planar||!finite(pt.y))return;
 const x=G.x(pt.x),y=G.y(pt.y);
 if(pt.kind!=='axisX'&&pt.kind!=='integerY')path(x,0,x,H,'#168f7980',1.1,[4,5]);
 if(pt.kind!=='axisY'&&pt.kind!=='integerX')path(0,y,W,y,'#168f7980',1.1,[4,5]);
 circ(x,y,11.5,'#00896813','#008968',1.9)
}
