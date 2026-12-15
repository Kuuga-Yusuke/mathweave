'use strict';
// A binding refers to the mathematical roles of two points. A line may
// depend on another bound line, never directly or indirectly on itself.
function gbInputIds(v){
 return v.binding?.flatMap(gbSourceIds)||[]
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
   if(!gbSourceValid(ref,byId))bad();
   for(const id of gbSourceIds(ref))visit(byId.get(id))
  }
  const [r,s]=v.binding;
  if(gbSameInputs(r,s)&&r.slot===s.slot&&r.index===s.index)bad();
  state.set(v,2)
 }
 items.forEach(visit)
}
function gbSameInputs(r,s){return r.a===s.a&&r.b===s.b||r.a===s.b&&r.b===s.a}
function gbDependentIds(id){
 const ids=new Set([id]);
 if(id!=null)for(const n of compiled.gb)if(n.item.pins?.includes(id))ids.add(n.id);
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
  const v=n.item;
  const roots=new Map();
  n.bindingSlots=[];
  const ends=v.binding.map((ref,i)=>{
   const source=gbNode(ref.a),other=gbNode(ref.b);
   if(source.paused||source.problem&&ref.slot!=='single'||other?.paused||other?.problem)return;
   if(ref.b==null)return gbSingleSource(source,ref.slot);
   if(ref.slot)return gbPairSource(ref,view);
   const pair=gbCachedPair(source,other,view);
   if(!roots.has(pair))roots.set(pair,gbFollowRoots(ref,pair.hits));
   const tracked=roots.get(pair);
   let p=tracked[ref.index];
   // Both branches of a secant converge to the same tangent point.
   // A second, independent point still determines a line at that instant.
   if(!p&&pair.hits.length===1&&pair.hits[0].tangent&&ref.index<2&&
      (pair.cut||ref.roots?.length===2))p=pair.hits[0];
   if(p)n.bindingSlots[i]=pair.hits.indexOf(p);
   return p
  });
  n.boundPoints=ends;
  const [p,q]=ends,l=p&&q&&locDist(p,q)>1e-8&&planeLine(p,q);
  if(!l||![l.k,l.c,p.x,p.y,q.x,q.y].every(x=>finite(x)&&abs(x)<=1e7)){
   n.paused=true;continue
  }
  n.paused=false;
  gbAssignLine(n,l,ends);gbRefresh(n)
 }
}
function gbBindingChoices(id){
 const skip=gbDependentIds(id);
 const score=t=>{
  const s=t.ref.slot;
  if(s==='fixed')return 300;
  if(S.board.tags[t.key]?.name)return 200;
  if(t.key===t.q.key)return 100;
  if(!s)return 50;
  if(s==='probe')return 40;
  if(s==='mid'||s.startsWith('arc'))return 30;
  return t.weight
 };
 return (cache.gb?.sources||[]).filter(t=>!skip.has(t.ref.a)&&!skip.has(t.ref.b))
   .sort((a,b)=>score(b)-score(a))
}
function gbMatchEndpoints(points,ends,tol=1e-6){
 if(!ends||locDist(...ends)<1e-8)return;
 const [a,b]=ends.map(p=>points.filter(q=>locDist(q.p,p)<tol));
 if(!a.length||!b.length)return;
 // Prefer explicitly chosen fixed/named points. Where several curves share
 // a crossing, keep both intersections on the same pair when possible.
 if(!a[0].ref.slot&&!b[0].ref.slot){
  for(const x of a)for(const y of b)if(!x.ref.slot&&!y.ref.slot&&
     gbSameInputs(x.ref,y.ref)&&x.ref.index!==y.ref.index)return [x,y]
 }
 if(locDist(a[0].p,b[0].p)>1e-8)return [a[0],b[0]]
}
function gbDrawHint(){
 return snapEnabled()?L('点两处或拖动画线。吸附到两个特殊点时自动绑定，按 Esc 取消。','Tap twice or drag. Snap to two points to bind the line. Esc cancels.'):
  L('点两处或拖动画线。开启吸附可自动绑定两点。','Tap twice or drag. Enable Snap to bind two points.')
}
function gbPinSource(id){
 return {p:gbNode(id).fixed,ref:{a:id,slot:'fixed'},key:gbPointKey({id},'fixed')}
}
function gbDraftPair(d){
 if(!(d.firstSnap||d.pinned)||!d.read?.key||d.loose||d.unbound||!d.last)return;
 const choices=gbBindingChoices(null);
 // “Draw through point” may explicitly pick one of several overlapping pins.
 if(d.pinned)choices.unshift(gbPinSource(d.pinned));
 return gbMatchEndpoints(choices,[d.fixed,d.last])
}
function gbBindData(pair){
 const ends=pair.map(t=>({x:t.p.x,y:t.p.y}));
 const v=gbCheckData(gbLineData(planeLine(...ends),ends));
 v.binding=pair.map(t=>({...t.ref}));return v
}

function gbBindable(n){
 return n?.item.kind==='line'&&!n.model&&!gbLocked(n.item)&&!gbCaseLine(n)
}
function gbBindButton(n){
 if(!gbBindable(n)||!n.line||!gbVisible(n.item)||n.item.binding)return '';
 const choices=gbBindingChoices(n.id);
 if(!choices.some(v=>locDist(v.p,choices[0].p)>1e-7))return '';
 if(n.item.pins?.every(Boolean))return button('gbBind:'+n.id+':again','gbLink',L('重选两点','Repick'),'tiny-action gb-bind-action','',14);
 const label=n.item.pins?L('绑定另一点','Bind second point'):L('绑定两点','Bind two points');
 return button('gbBind:'+n.id,'gbLink',label,'tiny-action gb-bind-action',
  L('点选定点、交点、中心、焦点、顶点或中点','Pick fixed points, intersections, centres, foci, vertices or midpoints'),14)
}
function gbBindStart(id,reselect=false){
 const n=gbNode(+id);if(!gbBindable(n))return;
 const choices=gbBindingChoices(n.id),pin=!reselect&&n.item.pins?.find(Boolean);
 if(!choices.length||!pin&&!choices.some(t=>locDist(t.p,choices[0].p)>1e-7)){
  return toast(L('需要两个不依赖这条直线的点。','Two points independent of this line are needed.'))
 }
 if(!reselect&&!pin){
  // A detached line remembers the two handles. Otherwise, prefer an
  // unambiguous existing chord before asking the user to pick points.
  const endpoints=gbMatchEndpoints(choices,n.item.ends);
  if(endpoints)return gbBindApply(n,endpoints);
  const line=normalLine(n.line);
  const near=choices.filter(v=>locDist(v.p,lineFoot(v.p,line))*G.u<1.5);
  for(const group of [near,near.filter(t=>!t.ref.slot)]){
   const unique=[...new Set(group.map(t=>t.q))];
   if(unique.length===2)return gbBindApply(n,gbMatchEndpoints(group,unique))
  }
 }
 gbTool('pan');extra.gbBind={id:n.id};
 if(pin){
  extra.gbBind.first=gbPinSource(pin);
  notice(L('点选另一处高亮点。按 Esc 取消。','Choose a second highlighted point. Esc cancels.'))
 }else notice(L('点选两个高亮点，按 Esc 取消。','Pick two highlighted points. Esc cancels.'));
 requestDraw()
}
function gbBindApply(n,pair){
 if(!pair)return;
 try{
  const data=gbBindData(pair);saveUndo();gbReplace(n,data);S.tool='pan';render();extra.gbPicked=n.id;
  toast(L('已绑定，两点移动时直线跟随。','Bound. The line follows both points.'))
 }catch(e){toast(e.message)}
}
function gbBindNear(p,choices){
 if(!p)return;
 const at={x:p.x??G.X(p.px),y:p.y??G.Y(p.py)};
 let best=(p.touch?21:13)/G.u,pick;
 for(const t of choices){
  const d=locDist(t.p,at);
  if(d<best-1e-8){best=d;pick=t}
 }
 return pick
}
function gbBindPreview(){
 const draft=extra.gbBind;if(!draft)return;
 setCursor('crosshair');
 const choices=gbBindingChoices(draft.id),hit=gbBindNear(hover,choices),first=draft.first?.p;
 for(const p of new Set(choices.map(t=>t.q)))circ(G.x(p.x),G.y(p.y),7,'#15886522','#00896d',1.6);
 if(first)graphDot(first.x,first.y,'#00896d','','nw',true);
 if(hit){
  if(first)segment(first.x,first.y,hit.p.x,hit.p.y,'#067966',1.75,[6,4]);
  graphDot(hit.p.x,hit.p.y,'#00896d',gbSourceLabel(hit.ref,hit.key),'ne',true)
 }
}
function gbBindClick(p){
 const d=extra.gbBind,n=gbNode(d.id);
 if(!gbBindable(n)){delete extra.gbBind;return}
 const choices=gbBindingChoices(d.id),q=gbBindNear(p,choices);
 if(!q)return toast(L('请点选高亮的点。','Choose a highlighted point.'));
 if(!d.first){
  d.first=q;
  notice(gbSourceLabel(q.ref,q.key)+L(' 已选，再选一点。按 Esc 取消。',' selected. Pick another point. Esc cancels.'));
  requestDraw();return
 }
 if(locDist(d.first.p,q.p)<1e-7)return toast(L('请选两个不同的点。','Pick two distinct points.'));
 const pair=d.first.ref.slot==='fixed'?[d.first,q]:gbMatchEndpoints(choices,[d.first.p,q.p]);
 if(!pair)return gbBindStart(n.id,true);
 gbBindApply(n,pair)
}
function gbBoundInspector(n){
 const label=L('两点绑定','Bound line');
 const tools=gbLocked(n.item)?'':row(
   button('gbBind:'+n.id+':again','',L('重选两点','Repick'),'tiny-action')+
   button('gbUnbind:'+n.id,'',L('解除绑定','Detach'),'tiny-action'),'gb-small');
 return '<section id="gbInspector" class="gb-inspector gb-bound"><div class="between"><strong>'+label+'</strong>'+tools+
  '</div><div id="gbBoundLive"></div>'+
  '<p class="small">'+L('直线跟随两点。点消失或重合时暂停，恢复后继续。','The line follows both points. It pauses if a point disappears or the two coincide.')+'</p></section>'
}
function gbBoundLive(n){
 const choices=gbBindingChoices(n.id);
 const rows=n.item.binding.map((ref,i)=>{
  const p=n.boundPoints?.[i],key=gbSourceKey(ref,n.bindingSlots?.[i]??ref.index);
  const label=gbSourceLabel(ref,key),source=gbItem(ref.a);
  const others=p?choices.filter(t=>t.key!==key&&locDist(t.p,p)<1e-7):[];
  const text=others.length&&!gbLocked(n.item)?'<select data-bind-end="'+i+'" title="'+esc(label)+'" aria-label="'+
   L('切换重合点的绑定来源','Choose which coincident point to follow')+'">'+
   [{key,ref},...others].map(t=>{
    const src=gbNode(t.ref.a),other=gbNode(t.ref.b);
    const extra=src.fixed?'':' · '+gbName(src)+(other?' × '+gbName(other):'');
    return '<option value="'+t.key+'">'+esc(gbSourceLabel(t.ref,t.key)+extra)+'</option>'
   }).join('')+'</select>':'<span>'+esc(label)+'</span>';
  return '<div class="gb-bound-point" data-no-i18n style="--source:'+source.color+'">'+text+'<b>'+
   (p?esc(pointCanvas(p,5)):L('等待恢复','Unavailable'))+'</b></div>'
 });
 const title=n.paused?'<div class="gb-paused">'+L('等待两个不同的点','Waiting for two distinct points')+'</div>':formula(n.tex);
 return title+rows.join('')
}
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.dataset.bindEnd===undefined||!gbEnabled())return;
 const n=gbCurrent(),i=+el.dataset.bindEnd;if(!n?.item.binding||gbLocked(n.item))return;
 const t=gbBindingChoices(n.id).find(t=>t.key===el.value);
 const p=n.boundPoints[i];if(!p||!t||locDist(t.p,p)>1e-7)return;
 // Convert both slots back to the current root order when either endpoint
 // changes its role. The old tracking array can then be discarded safely.
 const refs=n.item.binding.map((r,j)=>j===i?{...t.ref}:r.slot?{...r}:
   {a:r.a,b:r.b,index:n.bindingSlots[j]??r.index});
 if(gbSourceKey(refs[0])===gbSourceKey(refs[1]))return;
 saveUndo();n.item.binding=refs;render();extra.gbPicked=n.id
});
function gbUnbind(id){
 const n=gbNode(+id);if(!n?.item.binding||gbLocked(n.item))return;
 saveUndo();delete n.item.binding;S.tool='line';render();extra.gbPicked=n.id
}
Object.assign(actions,{gbBind:gbBindStart,gbUnbind});
