'use strict';
function gbPairFor(a,b,scene=cache.gb){
 return a&&b&&scene?.pairs.find(p=>p.a===a&&p.b===b||p.a===b&&p.b===a)
}
function gbScene(){
 for(const n of compiled.gb){gbRefresh(n);gbDemoSyncType(n)}
 const view=[G.u,G.cx,G.cy,W,H,english,!!(drag?.moved||anim||rangeFinger!=null)].join('/');
 gbResolveBindings(view);
 const visible=compiled.gb.filter(n=>gbVisible(n.item));
 const nodes=visible.filter(n=>!n.paused&&!n.join&&!n.fixed&&!n.problem&&(!n.line||S.showLine!==false));
 const sig=view+'|'+compiled.gb.map(n=>[n.id,n.sig,n.data.focus,n.item.clipTo,n.item.hidden,n.paused,n.item.demo?.t,n.item.demo?.branch,n.item.binding?JSON.stringify(n.item.ends):''].join(':')).join(',')+S.showLine;
 if(cache.gb?.sig===sig)return cache.gb;
 const scene=cache.gb={nodes,sig,pairs:[],points:[],cross:[],records:new Map()};
 scene.view=view;
 for(const n of compiled.gb)n.relation=gbDemoShape(n);
 for(const n of nodes){
  n.clip=null;
  if(n.conic)n.paths=gbCurveSamples(n.conic);
  else if(!n.line)n.segs=gbFieldSegments(n)
 }
 for(let i=0;i<nodes.length;i++)for(let j=0;j<i;j++){
  scene.pairs.push(gbCachedPair(nodes[j],nodes[i],view))
 }
 for(const node of nodes)if(node.line&&node.item.clipTo){
  const shape=gbNode(node.item.clipTo);
  node.clip=shape?.conic?.closed?gbCachedPair(node,shape,view).hits:[]
 }
 gbJoinClips(scene);gbConnectors(scene,visible);
 function add(p,kind,label,owners,curve,weight,key,name=''){
  if(!locFinite(p)||abs(p.x)+abs(p.y)>1e9)return;
  let q=scene.points.find(a=>locDist(a,p)<1e-7);
  if(!q){
   q={x:geoNumber(p.x),y:geoNumber(p.y),keys:[],kinds:[],ids:[],curves:[],weight:0,curve:false,planar:true};
   scene.points.push(q)
  }
  gbRegisterPoint(scene,q,key,kind,label,name,owners.length===1?owners[0]:null,weight);
  if(!q.kinds.includes(kind))q.kinds.push(kind);
  for(const n of owners){
   if(!q.ids.includes(n.id))q.ids.push(n.id);
   if(curve&&!n.line&&!q.curves.includes(n.id))q.curves.push(n.id)
  }
  q.curve=!!q.curves.length;
  if(q.weight<weight){q.kind=kind;q.label=label;q.weight=weight}
  return q
 }
 gbLinkEndpoints(scene,add);
 for(const p of scene.pairs){
  p.visible=p.hits.filter(q=>!gbClipped(p.a,q)&&!gbClipped(p.b,q));
  for(const hit of p.visible){
   const t=hit.tangent,kind=t?'tangent':'intersection';
   const name=t?L('切点','Tangency'):L('交点','Intersection');
   const key=gbPairKey(p,'cross'+p.hits.indexOf(hit));
   const q=add(hit,kind,name,[p.a,p.b],true,t?9:8,key,gbKey(scene.cross.length));
   if(q&&p.aux&&!q.name)q.secondary=true;
   if(q&&!q.name){
    q.name=gbKey(scene.cross.length);
    scene.cross.push(q)
   }
  }
  delete p.arcs;
  if(!p.aux&&p.cut&&p.visible.length===2){
   const [a,b]=p.visible;
   p.mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};p.length=locDist(a,b);
   add(p.mid,'midpoint',L('弦中点','Chord midpoint'),[p.a,p.b],false,3,gbPairKey(p,'mid'),'M');
   if(p.a.conic?.circ){
    p.arcs=gbArcMids(p.a.conic,a,b);
    p.arcs.forEach((q,i)=>add(q,'arcMidpoint',q.label.slice(0,-2),[p.a],true,6,gbPairKey(p,'arc'+i),i?'E':'D'))
   }
  }else{delete p.mid;delete p.length}
 }
 for(const n of visible)if(n.fixed)add(n.fixed,'fixed',L('定点','Fixed point'),[n],false,12,gbPointKey(n,'fixed'),'P');
 for(const n of compiled.gb)if(gbVisible(n.item)&&n.single)add(n.single,'single',L('退化点','Single point'),[n],false,5,gbPointKey(n,'single'),'P');
 const axes=[{k:0,c:0},{k:0,c:0,vertical:true}];
 for(const n of nodes){
  const o=n.conic;
  if(n.line){
   for(const ax of axes){
    const p=planeMeet(normalLine(n.line),normalLine(ax));
    if(p&&!gbClipped(n,p))add(p,'lineAxis',locusLabel(ax.vertical?'axisY':'axisX'),[n],false,2,gbPointKey(n,ax.vertical?'yAxis':'xAxis'))
   }
   for(const [i,p] of (n.item.ends||[]).entries())if(!n.item.binding&&!n.item.pins?.[i]&&!gbClipped(n,p))add(p,'anchor',L('直线控制点','Line handle'),[n],false,2,gbPointKey(n,'anchor'+i));
   continue
  }
  gbDefiningPoints(n).forEach((p,i)=>{
   const role=p.label.startsWith('F')?L('给定焦点','Given focus'):p.label==='V'?L('给定顶点','Given vertex'):L('给定点','Given point');
   const key=gbPointKey(n,'given'+(i+1));
   add(p,'given',role,[n],false,3,key,p.label)
  });
  const count={};
  const put=(p,kind,role,on=true,w=4,base='',slot)=>{
   const i=count[kind]||0;count[kind]=i+1;
   return add(p,kind,role,[n],on,w,gbPointKey(n,slot||kind+i),base)
  };
  if(o){
   if(n.item.demo?.definition)put(n.relation.P,'probe',L('定义动点','Moving point'),true,7,'P','probe');
   if(o.par){
    put(o.toWorld(0,0),'vertex',L('顶点','Vertex'),true,4,'V','vertex0');
    if(n.data.focus!==false){
     put(o.toWorld(-o.a,0),'directrix',L('准线与轴交点','Axis and directrix'),false);
     for(const s of [-1,1])put(o.toWorld(o.a,2*s*o.a),'latus',locusLabel('latus'))
    }
   }else{
    put(o.toWorld(0,0),'center',o.circ?L('圆心','Centre'):L('中心','Centre'),false,5,'O','center');
    const vs=[[-o.a,0],[o.a,0],...(o.hyp?[]:[[0,-o.b],[0,o.b]])];
    vs.forEach(([x,y],i)=>put(o.toWorld(x,y),'vertex',o.circ?L('圆的轴端点','Cardinal point'):locusLabel('vertex'),
     true,4,(o.circ?'E':'V')+gbIndex(i+1),'vertex'+i))
   }
   o.fs.forEach((p,i)=>put(p,'focus',L('焦点','Focus'),false,5,o.fs.length===1?'F':'F'+gbIndex(i+1),'focus'+i))
  }else{
   const local={pts:[],add(p,k){
    if(!locFinite(p)||this.pts.some(q=>locDist(q,p)<1e-6))return;
    this.pts.push({...p,kinds:new Set([k])});put(p,k,locusLabel(k))
   }};
   locImplicitLandmarks(local,null,n.field,n.segs);
   implicitBoundaries(local,n.tree,(l,k)=>{for(const p of gbFieldLine(n,l))local.add(p,k)})
  }
  for(const ax of axes){
   const values=o?gbCut(o,ax).hits:gbFieldLine(n,ax);
   for(const [i,p] of values.entries())put(p,'axis',locusLabel(ax.vertical?'axisY':'axisX'),true,2,'',(ax.vertical?'yAxis':'xAxis')+i)
  }
 }
 gbResolveNames(scene);gbJoinNames(scene);
 cache.features=scene.cross;
 return scene
}
function gbNear(p,nodes=cache.gb.nodes,limit=Infinity,prefer=null){
 let hit=null,score=Infinity;
 for(const node of nodes){
  const q=gbCurveFoot(node,p);if(!locFinite(q))continue;
  const d=locDist(q,p)*G.u;
  const cost=d-(prefer===node.id ? .08 : 0);
  if(d>limit||cost>=score)continue;
  score=cost;hit={...q,id:node.id,curve:!node.line,kind:node.line?'line':'curve',
   label:node.line?locusLabel('onLine'):locusLabel('curve'),snapped:false,planar:true}
 }
 return hit
}
function gbInspect(p,onlyCurve=false,prior=null){
 const scene=cache.gb;if(!scene)return;
 const spots=onlyCurve?scene.points.filter(s=>s.curve):scene.points;
 const pick=nearestGeoSpot(p,spots,prior);
 if(pick){
  const ids=onlyCurve?pick.curves:pick.ids;
  return {...pick,id:ids.includes(S.board.selected)?S.board.selected:ids[0],snapped:true}
 }
 const nodes=onlyCurve?scene.nodes.filter(n=>!n.line):scene.nodes.concat(scene.aux);
 return gbNear(p,nodes,onlyCurve?Infinity:p.touch||mobile()?18:11,S.board.selected)
}
// The weaker edge attraction is evaluated only after point and tangent
// targets. A constrained grip uses intersections of its rail with the curve.
function gbTargets(exclude,base=null,axis=null){
 const skip=gbDependentIds(exclude);
 const nodes=cache.gb.nodes.filter(n=>!skip.has(n.id)).concat(cache.gb.aux.filter(n=>!gbJoinKeys(n.item).includes(exclude)));
 const points=cache.gb.points.filter(q=>!q.ids.some(id=>skip.has(id)&&id!==exclude||id<-2&&gbJoinKeys(gbItem(gbPartOwner(id))).includes(exclude))&&(!q.ids.includes(exclude)||q.weight>=8&&q.ids.some(id=>id!==exclude)&&!gbNode(exclude)?.fixed));
 const rail=axis&&planeLine(base,{x:base.x+axis[0],y:base.y+axis[1]});
 const allowed=rail?points.filter(q=>locDist(lineFoot(q,normalLine(rail)),q)*G.u<.01):points;
 let intersections=null;
 if(rail){
  intersections=[];
  for(const node of nodes){
   const result=node.line?[planeMeet(normalLine(node.line),normalLine(rail))]:
    node.conic?gbCut(node.conic,rail).hits:gbFieldLine(node,rail);
   for(const p of result)if(p&&!gbClipped(node,p))intersections.push({...p,id:node.id,curve:!node.line})
  }
 }
 return {points:allowed,nodes,rail,intersections}
}
function gbPlace(d,p,raw){
 const {nodes,points,rail,intersections}=d.targets;
 const q=rail?lineFoot(raw,normalLine(rail)):raw;
 if(!snapEnabled()||p.alt){d.read=null;clearSnap();return q}
 const spot=nearestGeoSpot({...q,touch:p.touch},points,d.read);
 // On a rail, a nearby focus from a second curve can otherwise cover
 // the complete capture interval of an integer tick.
 if(spot&&d.axis){
  const tick=snapPosition(p,d.base,q,d.key,{axis:d.axis,lines:[],quiet:true});
  if(tick.planar&&locDist(tick,q)<locDist(spot,q)){
   d.read=null;return snapPosition(p,d.base,q,d.key,{axis:d.axis,lines:[]})
  }
 }
 if(spot){d.read={...spot,snapped:true};clearSnap();return spot}
 if(d.tangencies&&locDist(q,d.fixed)*G.u>26){
  let best,score=Infinity;
  for(const t of d.tangencies){
   const s=(q.x-d.fixed.x)*t.ux+(q.y-d.fixed.y)*t.uy;
   const v={x:d.fixed.x+s*t.ux,y:d.fixed.y+s*t.uy};
   const distance=locDist(v,q)*G.u;
   if(distance<geoRadius(p)*.76*(d.read===t?1.5:1)&&distance<score){score=distance;best={t,v}}
  }
  if(best){d.read=best.t;clearSnap();return best.v}
 }
 const grid=snapPosition(p,d.base||q,q,d.key,{axis:d.axis,lines:[]});
 if(grid.kind==='origin'||grid.planar&&(d.axis||Number.isInteger(grid.x)&&Number.isInteger(grid.y))){d.read=null;return grid}
 if(S.board.weak){
  const range=geoRadius(p)*.48*(d.read?.edge?1.3:1);
  let hit;
  if(intersections){
   let cost=range;
   for(const v of intersections){
    const s=locDist(q,v)*G.u;
    if(s<=cost){cost=s;hit=v}
   }
  }else hit=gbNear(q,nodes,range);
  if(hit){
   d.read={...hit,kind:hit.curve?'curve':'line',label:hit.curve?locusLabel('curve'):locusLabel('onLine'),edge:true,snapped:false};
   clearSnap();return hit
  }
 }
 d.read=null;return grid
}
function gbArcMids(o,a,b){
 const x=(a.x+b.x)/2-o.h,y=(a.y+b.y)/2-o.k,d=Math.hypot(x,y);
 const semi=d<=1e-10*o.a;
 let u=semi?locUnit({x:a.y-b.y,y:b.x-a.x}):{x:x/d,y:y/d};
 if(semi&&(u.y<0||u.y===0&&u.x<0))u={x:-u.x,y:-u.y};
 const theta=semi?PI:2*Math.acos(clamp(d/o.a,0,1));
 return [1,-1].map((s,i)=>({x:o.h+s*u.x*o.a,y:o.k+s*u.y*o.a,angle:i?TAU-theta:theta,
  length:o.a*(i?TAU-theta:theta),label:semi?(i?L('半圆二中点 E','Semicircle 2 midpoint E'):L('半圆一中点 D','Semicircle 1 midpoint D')):
   i?L('优弧中点 E','Major arc midpoint E'):L('劣弧中点 D','Minor arc midpoint D')}))
}
function gbValidateControl(key,v){
 const n=compiled.gb?.find(n=>n.prefix&&key.startsWith(n.prefix));if(!n)return;
 const k=key.slice(n.prefix.length);
 if(k==='ecc'&&(n.conic?.hyp?v<=1||v>100:v<0||v>=1))throw Error(n.conic?.hyp?L('双曲线需要 1 < e ≤ 100','Use 1 < e ≤ 100'):L('椭圆需要 0 ≤ e < 1','Use 0 ≤ e < 1'));
 if((['a','b'].includes(k)||n.model?.all.some(d=>d.loc===k&&d.range==='length'))&&v<=0)throw Error(L('长度必须大于零','Length must be positive'))
}
