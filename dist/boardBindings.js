'use strict';
// A binding stores the two geometric intersections, not a copy of the
// displayed rounded coordinates. A line may depend on an earlier bound
// line, but it may never be one of its own inputs.
function gbInputIds(v){
 return v.binding?.flatMap(q=>[q.a,q.b])||[]
}
function gbCheckBindings(items,bad){
 const state=new Map(),byId=new Map(items.map(v=>[v.id,v]));
 function visit(v){
  if(!v.binding){if(v.binding!=null)bad();return}
  if(state.get(v)===2)return;
  if(state.get(v)===1||v.kind!=='line'||v.id<=2&&!v.local||v.form||v.pins||v.tangentTo||
     !v.ends||!Array.isArray(v.binding)||v.binding.length!==2)bad();
  state.set(v,1);
  for(const ref of v.binding){
   if(!ref||ref.a===ref.b||!Number.isSafeInteger(ref.index)||ref.index<0||ref.index>=4096)bad();
   if(ref.roots!=null&&(!Array.isArray(ref.roots)||ref.roots.length>4||ref.roots.length<1||
      ref.roots.some(p=>!p||!finite(p.x)||!finite(p.y)||p.missing!=null&&typeof p.missing!=='boolean')))bad();
   for(const id of [ref.a,ref.b]){
    const src=byId.get(id);if(!src||['point','join'].includes(src.kind))bad();
    visit(src)
   }
  }
  const [r,s]=v.binding;
  if(gbSameInputs(r,s)&&r.index===s.index)bad();
  state.set(v,2)
 }
 items.forEach(visit)
}
function gbSameInputs(r,s){return r.a===s.a&&r.b===s.b||r.a===s.b&&r.b===s.a}
function gbDependentIds(id){
 const ids=new Set([id]);
 for(const n of compiled.gbBindingOrder||[])if(gbInputIds(n.item).some(k=>ids.has(k)))ids.add(n.id);
 return ids
}
function gbOrderBindings(){
 const order=compiled.gbBindingOrder=[],seen=new Set();
 function visit(n){
  if(!n?.item.binding||seen.has(n))return;
  seen.add(n);gbInputIds(n.item).forEach(id=>visit(gbNode(id)));order.push(n)
 }
 compiled.gb.forEach(visit)
}
function gbCachedPair(a,b,view){
 // Use one calculation for the construction, the rendered marks and snapping.
 // Hidden parents keep their geometry without contributing visible marks.
 if(a.id>b.id)[a,b]=[b,a];
 for(const n of [a,b])if(!n.conic&&!n.line)n.segs=gbFieldSegments(n);
 const key=a.id+','+b.id,store=cache.gbPairMemo??=new Map();
 const token=a.sig+'|'+b.sig+((!a.conic&&!a.line||!b.conic&&!b.line)?view:'');
 let entry=store.get(key);
 if(entry?.token!==token){
  const pair=gbPair(a,b);
  entry={token,pair};store.set(key,entry)
 }
 gbCaseOrder(entry.pair);return entry.pair
}
function gbBindingHits(ref,view){
 const a=gbNode(ref.a),b=gbNode(ref.b);
 if(!a||!b||a.paused||b.paused||a.problem||b.problem)return [];
 return gbCachedPair(a,b,view).hits
}
// Two conics may have four roots. Match the small sets one-to-one even
// across a parameter seam. If one branch disappears, reserve its slot so
// a line does not jump to the other side of the conic. Retain these last
// positions in the project for reopening a paused construction.
function gbFollowRoots(ref,hits){
 if(!hits.length||hits.length>4||![ref.a,ref.b].every(id=>gbNode(id).line||gbNode(id).conic))return hits;
 const old=ref.roots??=[];
 if(old.length===hits.length&&hits.every((p,i)=>!old[i].missing&&p.x===old[i].x&&p.y===old[i].y))return hits;
 const slots=Array.from({length:Math.max(old.length,hits.length)},(_,i)=>i);
 const active=slots.filter(i=>old[i]&&!old[i].missing);
 const pool=active.length>=hits.length?active:slots;
 let best=Infinity,order;
 function match(used,score){
  if(score>=best)return;
  if(used.length===hits.length){
   if(active.length<hits.length&&active.some(i=>!used.includes(i)))return;
   order=used;best=score;return
  }
  const p=hits[used.length];
  for(const i of pool)if(!used.includes(i)){
   match([...used,i],score+(old[i]?locDist(old[i],p):0))
  }
 }
 match([],0);
 if(!order)return hits;
 const roots=slots.map(i=>hits[order.indexOf(i)]);
 ref.roots=roots.map((p,i)=>p?{x:p.x,y:p.y}:{...old[i],missing:true});
 return roots
}
function gbResolveBindings(view){
 for(const n of compiled.gbBindingOrder){
  const v=n.item,[r,s]=v.binding;
  const ar=gbBindingHits(r,view),br=gbBindingHits(s,view);
  const a=gbFollowRoots(r,ar),b=gbSameInputs(r,s)?a:gbFollowRoots(s,br);
  const p=a[r.index],q=b[s.index];
  const l=p&&q&&locDist(p,q)>1e-8&&planeLine(p,q);
  if(!l||![l.k,l.c,p.x,p.y,q.x,q.y].every(x=>finite(x)&&abs(x)<=1e7)){
   n.paused=true;continue
  }
  n.paused=false;
  n.bindingSlots=[ar.indexOf(p),br.indexOf(q)];
  gbAssignLine(n,l,[p,q]);gbRefresh(n)
 }
}
function gbBindingChoices(id){
 const skip=gbDependentIds(id),points=[];
 for(const pair of cache.gb?.pairs||[]){
  if(pair.aux||skip.has(pair.a.id)||skip.has(pair.b.id))continue;
  for(const p of pair.visible){
   const index=pair.hits.indexOf(p);
   if(index<0||index>=4096)continue;
   const ref={a:pair.a.id,b:pair.b.id,index};
   const name=gbNamed(gbPairKey(pair,'cross'+index),gbKey(index));
   points.push({p,ref,name})
  }
 }
 return points
}
function gbMatchEndpoints(points,ends,tol=1e-6){
 const [a,b]=ends.map(p=>points.filter(q=>locDist(q.p,p)<tol).sort((r,s)=>locDist(r.p,p)-locDist(s.p,p)));
 for(const x of a)for(const y of b)if(gbSameInputs(x.ref,y.ref)&&x.ref.index!==y.ref.index)return [x,y];
 return a.length&&b.length&&locDist(a[0].p,b[0].p)>1e-8?[a[0],b[0]]:null
}
function gbBindData(pair){
 const ends=pair.map(t=>({x:t.p.x,y:t.p.y}));
 const v=gbCheckData(gbLineData(planeLine(...ends),ends));
 v.binding=pair.map(t=>({...t.ref}));return v
}
function gbBindable(n){
 return n&&n.item.kind==='line'&&!n.model&&!n.item.binding&&!gbLocked(n.item)&&!gbCaseLine(n)&&!n.item.pins
}
function gbBindButton(n){
 if(!gbBindable(n)||!n.line||!gbVisible(n.item))return '';
 const choices=gbBindingChoices(n.id);
 if(!choices.some(v=>locDist(v.p,choices[0].p)>1e-7))return '';
 return button('gbBind:'+n.id,'gbLink',L('绑定交点','Bind intersections'),'tiny-action gb-bind-action',L('让直线始终通过两个动交点','Keep this line through two moving intersections'),14)
}
function gbBindStart(id){
 const n=gbNode(+id);if(!gbBindable(n))return;
 const choices=gbBindingChoices(n.id);
 if(choices.length<2)return toast(L('需要两个独立于这条直线的交点。','Two independent intersections are needed.'));
 const near=choices.filter(v=>locDist(v.p,lineFoot(v.p,normalLine(n.line)))*G.u<1.5);
 const unique=near.filter((v,i)=>!near.slice(0,i).some(q=>locDist(q.p,v.p)<1e-7));
 if(unique.length===2)return gbBindApply(n,gbMatchEndpoints(near,unique.map(v=>v.p)));
 gbTool('pan');extra.gbBind={id:n.id};
 notice(L('依次点选两个交点，按 Esc 取消。','Pick two intersections. Esc cancels.'));requestDraw()
}
function gbBindApply(n,pair){
 if(!pair)return;
 try{
  const data=gbBindData(pair);saveUndo();gbReplace(n,data);S.tool='pan';render();extra.gbPicked=n.id;
  toast(L('已绑定，移动原图形试试。','Bound. Try moving a source object.'))
 }catch(e){toast(e.message)}
}
function gbBindPreview(){
 const draft=extra.gbBind;if(!draft)return;
 setCursor('crosshair');
 const points=gbBindingChoices(draft.id);
 for(const {p} of points)circ(G.x(p.x),G.y(p.y),8,'#15886522','#00896d',1.7);
 if(draft.first)graphDot(draft.first.x,draft.first.y,'#00896d','','nw',true)
}
function gbBindClick(p){
 const d=extra.gbBind,n=gbNode(d.id);
 if(!gbBindable(n)){delete extra.gbBind;return}
 const choices=gbBindingChoices(d.id),q=choices.sort((a,b)=>locDist(a.p,p)-locDist(b.p,p))[0];
 if(!q||locDist(p,q.p)*G.u>(p.touch?21:13))return toast(L('请点选高亮交点。','Choose a highlighted intersection.'));
 if(!d.first){d.first=q.p;notice(L('再选另一个交点，按 Esc 取消。','Pick the second intersection. Esc cancels.'));requestDraw();return}
 const pair=gbMatchEndpoints(choices,[d.first,q.p]);
 if(!pair)return toast(L('请选两个不同的交点。','Pick two distinct intersections.'));
 gbBindApply(n,pair)
}
function gbBoundInspector(n){
 const name=L('绑定交点','Bound intersections');
 return '<section id="gbInspector" class="gb-inspector gb-bound"><div class="between"><strong>'+name+'</strong>'+
  (gbLocked(n.item)?'':button('gbUnbind:'+n.id,'',L('解除绑定','Detach'),'tiny-action'))+'</div><div id="gbBoundLive"></div>'+
  '<p class="small">'+L('移动原图形，直线跟随两个交点。交点消失或重合时暂停，重新相交后恢复。','Move a source object to update the line. It pauses if either intersection disappears or they coincide.')+'</p></section>'
}
function gbBoundLive(n){
 if(n.paused)return '<div class="gb-paused">'+L('等待两个不同的交点','Waiting for two distinct intersections')+'</div>';
 const points=n.item.binding.map((r,i)=>{
  const label=gbNamed(gbPairKey({a:gbNode(r.a),b:gbNode(r.b)},'cross'+(n.bindingSlots?.[i]??r.index)),gbKey(i));
  return fact(esc(label),pointCanvas(n.item.ends[i],5))
 });
 return formula(n.tex)+points.join('')
}
function gbUnbind(id){
 const n=gbNode(+id);if(!n?.item.binding||gbLocked(n.item))return;
 saveUndo();delete n.item.binding;S.tool='line';render();extra.gbPicked=n.id
}
Object.assign(actions,{gbBind:gbBindStart,gbUnbind});
