'use strict';
function gbPlain(t,priority=0,digits=5){
 const show=(x,p)=>gbPlain(x,p,digits);
 if(typeof t==='number'){
  const value=digits===5?pretty(t,5):String(+t.toPrecision(digits)).replace(/e([+-]?\d+)/,'*10^($1)');
  return t<0&&priority>=4?'('+value+')':value
 }
 if(!Array.isArray(t))return t==='pi'?'π':String(t);
 const [op,a,b]=t;
 // Canvas captions are plain text. Preserve branch conditions instead of
 // sending raw typesetting commands to fillText.
 if(digits===5){
  if(op==='cases'){
   const rows=[];
   for(let i=1;i<t.length;i+=2){
    const test=i+1<t.length?show(t[i+1]):L('其他','otherwise');
    rows.push(show(t[i])+'  ('+test+')')
   }
   return rows.join('   |   ')
  }
  if(op==='and')return show(a)+' ∧ '+show(b);
  if(relationOps.has(op))return show(a)+' '+({'<=':'≤','>=':'≥','==':'=','!=':'≠'}[op]||op)+' '+show(b);
  if(op==='logbase'){
   const base=show(b);
   const sub=/^\d+$/.test(base)?base.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[+d]):base==='a'?'ₐ':'_('+base+')';
   return 'log'+sub+'('+show(a)+')'
  }
  if(op==='cbrt')return '∛('+show(a)+')';
  if(op==='abs')return '|'+show(a)+'|'
 }
 const rank={'+':1,'-':1,'*':2,'/':2,neg:3,'^':4}[op];
 const bracket=s=>rank<priority?'('+s+')':s;
 if(!rank)return (op==='sqrt'?'√':op)+'('+t.slice(1).map(x=>show(x)).join(',')+')';
 if(op==='neg')return bracket('−'+show(a,3));
 if(op==='^')return bracket(show(a,5)+({2:'²',3:'³',4:'⁴'}[b]||'^'+show(b,5)));
 const left=show(a,rank),right=show(b,rank+1);
 const mid=op==='*'?typeof a==='number'&&/^[a-z(π]/.test(right)?'':'·':op==='-'?' − ':op==='+'?' + ':op;
 return bracket(left+mid+right)
}
function gbPlainEquation(n){
 if(n.line)return n.line.vertical?'x = '+pretty(n.line.c,5):'y = '+gbPlain(sumTerm(n.line.k?mulTerm(n.line.k,'x'):0,n.line.c));
 const t=n.tree;
 if(n.conic&&isOp(t,'-'))return gbPlain(t[1])+' = '+gbPlain(t[2]);
 return gbPlain(t)+' = 0'
}
function gbEquationTag(n){
 const text=(n.aux?n.title+'  ':'')+gbPlainEquation(n);
 let pts=[];
 if(n.line){
  const a=gbLineFrame(n.line,S.view);
  pts=n.aux&&n.clip?.length===2?[.55,.4,.68,.24,.84].map(t=>({x:n.from.x+(n.to.x-n.from.x)*t,y:n.from.y+(n.to.y-n.from.y)*t})):
   n.clip?.length===2?[locSegFoot(a.p,...n.clip),...n.clip]:[.24,-.26,.1,-.13,.36,-.35].map(t=>a.at(t*Math.min(W,H)/G.u))
 }else if(n.conic){
  for(const {pts:list} of n.paths)for(const t of [.12,.39,.88,.65,.24,.51,.31,.72,.56,.16,.46])pts.push(list[Math.floor((list.length-1)*t)])
 }else for(let i=0;i<n.segs.length;i+=Math.max(1,Math.floor(n.segs.length/30))){
  const [a]=n.segs[i];pts.push({x:G.X(a[0]),y:G.Y(a[1])})
 }
 const key='eq_'+gbNoteId(n.id),saved=S.board.tags[key];
 if(saved?.ax!=null){
  const anchor=gbCurveFoot(n,{x:saved.ax,y:saved.ay});
  if(anchor)pts=[anchor,...pts]
 }
 const positions=pts.map(p=>[G.x(p.x),G.y(p.y)]).filter(([x,y])=>x>=4&&x<=W-4&&y>=4&&y<=H-4);
 if(positions.length)gbTag(key,...positions[0],text,n.item.color,positions[0][1]<H/2?'ne':'se',true,'','',positions)
}
function gbGuide(p,d){
 const line=planeLine(p,{x:p.x+d.x,y:p.y+d.y});if(line)straight(line.vertical?Infinity:line.k,line.c,'#92a4be',1.45,[6,5])
}
function gbGuides(node){
 const o=node.conic;if(!o)return;
 if(node.data.focus){
  if(node.item.form==='eccLine'){
   const {A,B,C}=node.item.args,l=gbABC(A,B,C);
   straight(l.vertical?Infinity:l.k,l.c,'#9273ba',1.65,[6,5])
  }else if(o.par)gbGuide(o.toWorld(-o.a,0),o.rotated(0,1));
  if(o.hyp)for(const s of [-1,1])gbGuide(o.toWorld(0,0),o.rotated(o.a,s*o.b))
 }
}
function gbJoinEdges(edges){
 // Marching squares emits tiny unordered segments. Join neighbours before
 // stroking so a dashed curve does not restart its pattern in every cell.
 const map=new Map(),key=p=>Math.round(p[0]*1e4)+':'+Math.round(p[1]*1e4);
 for(const l of edges)for(const p of l){const k=key(p);if(!map.has(k))map.set(k,[]);map.get(k).push(l)}
 const seen=new Set(),paths=[];
 for(const line of edges){
  if(seen.has(line))continue;
  seen.add(line);
  const chain=p=>{
   const a=[p];
   for(;;){
    const k=key(p),next=map.get(k).find(e=>!seen.has(e));if(!next)return a;
    seen.add(next);p=key(next[0])===k?next[1]:next[0];a.push(p)
   }
  };
  paths.push(chain(line[0]).reverse().concat(chain(line[1])))
 }
 return paths
}
function gbStroke(n){
 const {item:v,line:l,clip:ends}=n;
 const color=v.color,dash=gbPatternDash(v.dash),width=v.width;
 if(l){
  if(ends){
   if(ends.length===2)segment(ends[0].x,ends[0].y,ends[1].x,ends[1].y,color,width+1,dash);
   if(ends.length===1)graphDot(ends[0].x,ends[0].y,color)
  }else straight(l.vertical?Infinity:l.k,l.c,color,width,dash)
 }else if(n.conic){
  for(const path of n.paths)poly(path.pts.map(p=>[G.x(p.x),G.y(p.y)]),color,width,null,dash)
 }else{
  if(n.joinSrc!==n.segs){n.joinSrc=n.segs;n.joined=gbJoinEdges(n.segs)}
  for(const list of n.joined)poly(list,color,width,null,dash)
 }
}
function gbLineGrips(n){
 if(!n?.line||n.item.binding||!gbVisible(n.item)||gbLocked(n.item)||n.model)return [];
 if(gbCaseLine(n)){
  const hits=gbCaseNode().info?.hits;
  if(hits?.length===2)return hits
 }
 if(drag?.key==='geoControl'&&drag.id===n.id)return gbHandleOrder(drag,drag.fixed,drag.last||drag.moving);
 if(n.item.pins)return n.item.ends;
 if(n.clip)return n.clip.length===2?n.clip:[];
 if(n.item.ends?.every(p=>G.x(p.x)>10&&G.x(p.x)<W-10&&G.y(p.y)>66&&G.y(p.y)<H-10))return n.item.ends;
 const {k:m,c,vertical}=n.line;
 if(vertical)return [{x:c,y:S.view.y-2},{x:c,y:S.view.y+2}];
 const j=(S.view.x+m*(S.view.y-c))/(1+m*m),delta=Math.min(5.2,.425*Math.min(W,H)/G.u)/Math.hypot(1,m);
 return [j-delta,j+delta].map(x=>({x,y:m*x+c}))
}
function gbDefiningPoints(n){
 const {args:v,form}=n.item;if(!form)return [];
 const names={triple:['A','B','C'],diameter:['A','B'],five:['A','B','C','D','E'],foci:['F₁','F₂'],eccFoci:['F₁','F₂'],eccLine:['F'],focusPoint:['F₁','F₂','P'],vertexFocus:['V','F'],directrix:['F']}[form];
 return names?names.map((label,i)=>({...gbPoint(v,i+1),label})):[]
}
function gbReserveGrips(){
 const reserve=p=>{const x=G.x(p.x),y=G.y(p.y);occupied.push([x-10,y-10,x+10,y+10])};
 if(S.tool==='line'){gbLineGrips(gbRuler()).forEach(reserve);const v=gbIntercept(gbRuler());if(v)reserve(v)}
 if(S.tool==='shift'){
  const n=gbShape(),o=n?.conic;
  if(n)gbDefiningPoints(n).forEach(reserve);
  if(o){reserve(o.toWorld(o.a,0));if(!o.circ&&!o.par)reserve(o.toWorld(0,o.b))}
 }
 for(const q of cache.gb.points)if(q.name&&(!q.secondary||S.board.coords)||q.custom||q.kinds.includes('fixed')||S.board.vertices&&q.kinds.includes('vertex'))reserve(q);
 for(const n of cache.gb.nodes){
  if(n.conic&&n.data.focus)n.conic.fs.forEach(reserve);
  if(n.conic&&(S.board.centers||n.conic.circ&&n.data.focus))reserve({x:n.conic.h,y:n.conic.k})
 }
}
function gbGrips(){
 cache.linePts=[];
 if(S.tool==='line'){
  const n=gbRuler();cache.linePts=gbLineGrips(n);
  cache.linePts.forEach(({x,y},i)=>{
   if(n.item.pins?.[i])return;
   grabDot(x,y,n.item.color,'','geo'+i)
  });gbAxisHandle(n);return
 }
 if(S.tool!=='shift')return;
 const n=gbShape();if(!n||!gbVisible(n.item)||gbLocked(n.item))return;
 const o=n.conic,color=n.item.color,def=gbDefiningPoints(n);
 if(def.length){
  def.forEach((p,i)=>grabDot(p.x,p.y,color,'','gbGiven'+(i+1),i%2?'nw':'ne'));
  if(o&&!def.some(q=>locDist(q,{x:o.h,y:o.k})<1e-9))grabDot(o.h,o.k,colors[2],'','center','sw');
  return
 }
 if(n.symbolic||n.problem)return;
 if(n.model&&!n.model.conic){
  const m=n.model,x=m.val('dx'),y=m.val('dy'),s=Math.min(2.2,118/G.u);
  if(m.roles.stretchX){
   const a=x+s*m.val('stretchX'),b=y+s*m.val('stretchY');
   segment(x,y,a,y,color,1.7,[5,4]);segment(x,y,x,b,colors[3],1.7,[5,4]);
   grabDot(a,y,color,L('横向伸缩','Scale x'),'gbSX','se');grabDot(x,b,colors[3],L('纵向伸缩','Scale y'),'gbSY','nw')
  }
  if(m.roles.dx)grabDot(x,y,colors[2],L('平移','Move'),'center','sw');return
 }
 if(!o||n.model&&n.data.level!==0)return;
 const {h,k,a,b}=o,P=o.toWorld(a,0);
 segment(h,k,P.x,P.y,color,1.55,[5,4]);
 if(!o.circ&&!o.par){
  const Q=o.toWorld(0,b);
  segment(h,k,Q.x,Q.y,colors[3],1.55,[5,4]);
  grabDot(Q.x,Q.y,colors[3],'','geoB','nw');
  if(S.board.special&&!n.item.demo?.axes)gbTag('grip_'+n.id+'_b',G.x(Q.x),G.y(Q.y),'b = '+pretty(b),colors[3],'nw')
 }
 if(!o.par||!gbFocusEditable(n)){
  grabDot(P.x,P.y,color,'','geoA','ne');
  if(S.board.special&&!n.item.demo?.axes)gbTag('grip_'+n.id+'_a',G.x(P.x),G.y(P.y),(o.par?'p':o.circ?'R':'a')+' = '+pretty(a),color)
 }
 if(!n.model&&!n.item.form&&!o.par&&!o.circ){
  const left=o.toWorld(-o.a,0),bottom=o.toWorld(0,-o.b);
  grabDot(left.x,left.y,color,'','geoA2','sw');
  if(!o.hyp)grabDot(bottom.x,bottom.y,colors[3],'','geoB2','sw')
 }
 if(gbFocusEditable(n))o.fs.forEach((f,i)=>grabDot(f.x,f.y,'#8154be','','gbFocus'+i));
 grabDot(h,k,colors[2],'','center','sw')
}
function gbDraw(){
 if(S.board.lesson)return gbDrawLesson();
 gbToolbar();viewport(14,10);grid();gbLabelsBar();gbBeginLabels();
 const scene=gbScene(),active=gbCurrent();
 for(const node of scene.nodes)gbGuides(node);
 for(const node of scene.aux)gbStroke(node);
 for(const node of scene.nodes)if(node!==active)gbStroke(node);
 if(scene.nodes.includes(active))gbStroke(active);
 gbReserveGrips();
 if(S.board.angleLabels){gbPaintAngle();gbCaseWedges()}
 const pair=gbPairFor(gbShape(),gbRuler());
 for(const n of scene.nodes)gbPaintDemo(n);
 gbPointMarks(scene);
 if(S.board.chordLabels)for(const p of scene.pairs){
  if(p.length&&(p===pair||p.b.item.clipTo===p.a.id)){
   gbMarkMidpoint(p)
  }
 }
 if(S.board.equations)for(const n of scene.nodes)gbEquationTag(n);
 for(const part of scene.aux)if(gbLinkLabels(part.item))gbEquationTag(part);
 gbGrips();gbDrawDraft();gbPlacePreview();
 const target=hover&&handleAt(hover.px,hover.py);
 setCursor(target?'move':['draw','tangent','measure'].includes(S.tool)?'crosshair':'grab');
 gbFinishLabels();gbBindPreview();gbSyncPanel();gbReadout();gbShowCase()
}
function gbMarkMidpoint(pair){
 const p=pair.mid,color=pair.b.item.color,length=schoolNumbers.chord(pair)||pretty(pair.length,4);
 const X=G.x(p.x),Y=G.y(p.y);
 circ(X,Y,4.3,color,'#fff',1.8);
 gbTag('len_'+pair.a.id+'_'+pair.b.id,X,Y,L('弦长 ','Chord ')+length,color,'s',true)
}
