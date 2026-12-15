'use strict';
// Offsets are stored relative to the attachment point in CSS pixels. A
// zoom changes the graph's coordinates but not the space needed by text.
function gbBeginLabels(){
 cache.gbNotes=[];cache.gbQueue=[];cache.gbLabelLimits=occupied.slice()
}
function gbTag(key,x,y,text,color,loc='ne',bold=false,pointKey='',fallback='',anchors=null){
 if(!text||!finite(x+y)||!prefs.labels)return;
 const saved=S.board.tags[key];
 cache.gbQueue.push({key,x,y,text,color,loc,bold,pointKey,fallback,anchors,saved})
}
function gbTagAt(p){
 if(!p||!cache.gbNotes)return;
 for(let j=cache.gbNotes.length-1;j>=0;j--){
  const v=cache.gbNotes[j];
  if(p.px>=v.left&&p.px<=v.left+v.width&&p.py>=v.top&&p.py<=v.top+v.height)return v
 }
}
function gbDraggableTag(p){
 if(!S.board.lesson&&['draw','tangent'].includes(S.tool))return;
 const n=gbTagAt(p);if(!n||S.tool==='measure'&&!n.key.startsWith('angle_'))return;
 const h=handleAt(p.px,p.py);
 if(h&&Math.hypot(h.px-p.px,h.py-p.py)<=6)return;
 return n
}
function gbMoveTag(d,p){
 const v=d.note,b=S.board.tags,n=b[v.key]??={};
 n.dx=v.left+v.width/2-v.x+p.px-d.start.px;
 n.dy=v.top+v.height/2-v.y+p.py-d.start.py;
 if(v.key.startsWith('eq_')){n.ax=G.X(v.x);n.ay=G.Y(v.y)}
}
function gbPaintTag(v){
 let {key,x,y,text,color,loc,bold,pointKey,fallback,anchors,saved}=v;
 const manual=saved?.dx!=null,small=W<600;
 const font=(bold?'600 ':'500 ')+(small?12:14)+'px "Segoe UI","Microsoft YaHei",Arial,sans-serif';
 g.font=font;
 const w=Math.ceil(g.measureText(text).width)+(small?14:21),h=small?25:31;
 const opts={ne:[12,-h-13],nw:[-w-12,-h-13],se:[12,13],sw:[-w-12,13],n:[-w/2,-h-18],s:[-w/2,18],e:[18,-h/2],w:[-w-18,-h/2],farW:[-w-36,-h/2-5],farE:[36,-h/2+5]};
 const candidates=anchors||[[x,y]];
 for(const [px,py] of candidates){
  if(!finite(px+py)||px<0||py<0||px>W||py>H||w>W-10)continue;
  const positions=manual?[[saved.dx-w/2,saved.dy-h/2]]:
    [loc==='middle'?[-w/2,-h/2]:opts[loc]||opts.ne,...Object.values(opts)];
  if(!manual&&key.startsWith('eq_j')&&W<620){
   // Place long labels outside a narrow triangle before trying the
   // ordinary positions alongside a line.
   const link=cache.gb.aux.find(v=>'eq_'+gbNoteId(v.id)===key);
   if(link?.clip){
    const ys=[link.from,...link.owner.info.hits].map(q=>G.y(q.y));
    const x=clamp(-w/2,7-px,W-7-px-w),top=Math.min(...ys)-py-h,bottom=Math.max(...ys)-py;
    const outward=G.y(link.to.y)<G.y(link.from.y)?-1:1,rows=[];
    for(const gap of [12,48,78]){
     const y=outward<0?top-gap:bottom+gap;
     rows.push([x,y],[clamp(x,7-px,Math.max(7,W-80-w)-px),y],[7-px,y])
    }
    positions.unshift(...rows)
   }
  }
  if(!manual&&(!anchors||px===candidates.at(-1)[0]&&py===candidates.at(-1)[1]&&/^(?:eq_j|grip_)/.test(key))){
   // A narrow screen can leave no room beside a short chord. Try a
   // second row with a leader, on the requested side of the point first.
   const up=loc.startsWith('n');
   for(const gap of [42,65,89,116,142])for(const dy of up?[-h-gap,gap]:[gap,-h-gap]){
    positions.push([-w/2,dy],[-w-8,dy],[8,dy]);
    if(anchors)positions.push([clamp(-w/2,7-px,W-7-px-w),dy])
   }
  }
  for(const offset of positions){
   let l=Math.round(px+offset[0]),t=Math.round(py+offset[1]);
   if(manual){
    l=clamp(l,5,W-w-5);t=clamp(t,5,H-h-5);
    // Keep the label recoverable after a resize or a panel change.
    for(const [a,b,c,d] of cache.gbLabelLimits){
     if(l>=c||l+w<=a||t>=d||t+h<=b)continue;
     const choices=[[l,b-h-6],[l,d+6],[a-w-6,t],[c+6,t]].filter(([i,j])=>i>=4&&j>=4&&i+w<=W-4&&j+h<=H-4);
     if(choices.length)[l,t]=choices.sort(([i,j],[r,s])=>Math.hypot(i-l,j-t)-Math.hypot(r-l,s-t))[0]
    }
   }else if(!isFree(l,t,w,h))continue;
   occupied.push([l-3,t-3,l+w+3,t+h+3]);
   cache.gbNotes.push({key,x:px,y:py,left:l,top:t,width:w,height:h,color,text,font,manual,pointKey});
   return true
  }
 }
 if(fallback&&text!==fallback)return gbPaintTag({...v,text:fallback,fallback:''})
}
function gbFinishLabels(){
 const priority=v=>v.saved?.dx!=null?0:v.saved?.name?1:v.pointKey?2:v.key.startsWith('eq_')?4:3;
 for(const v of cache.gbQueue.sort((a,b)=>priority(a)-priority(b)))gbPaintTag(v);
 cache.gbNotes.sort((a,b)=>Number(a.manual)-Number(b.manual));
 const hit=gbTagAt(hover);
 for(const n of cache.gbNotes){
  const {left:l,top:t,width:w,height:h,x,y}=n;
  const ex=clamp(x,l,l+w),ey=clamp(y,t,t+h),dist=Math.hypot(ex-x,ey-y);
  if(dist>28)path(x+(ex-x)*7/dist,y+(ey-y)*7/dist,ex,ey,'#667c9cac',1.1,[3,3])
 }
 g.save();
 for(const n of cache.gbNotes){
  const {left:l,top:t,width:w,height:h}=n;
  const active=drag?.key==='gbNote'?drag.note.key===n.key:n===hit&&!drag;
  g.shadowColor='#192e4c1d';g.shadowBlur=8;g.shadowOffsetY=2;
  rounded(l+.5,t+.5,w,h,7,active?'#f0f6ff':'#fffffff7');g.shadowBlur=0;g.shadowOffsetY=0;
  rounded(l+.5,t+.5,w,h,7,null,active?'#7298ef':'#dce3ed');
  g.fillStyle=n.color;g.font=n.font;g.textAlign='center';g.textBaseline='middle';
  g.fillText(n.text,l+w/2,t+h/2+.5)
 }
 g.restore();
 if(extra.gbPlotPoint)setCursor('crosshair');
 else if(extra.gbNamePick){
  for(const q of gbEditablePoints()){
   const x=G.x(q.x),y=G.y(q.y);
   if(x>=0&&x<=W&&y>=0&&y<=H)circ(x,y,6,'#2663dc44','#2158c6',1.5)
  }
  setCursor('crosshair')
 }else if(hit&&!drag&&gbDraggableTag(hover))setCursor('grab')
}
function gbPointAt(p,list=gbEditablePoints()){
 const r=p.touch?20:11;
 let q,best=r;
 for(const candidate of list){
  const d=locDist(p,candidate)*G.u;if(d>best)continue;
  q=candidate;best=d
 }
 return q
}
function gbClickNote(p){
 if(extra.gbNamePick){
  const q=gbPointAt(p);
  if(q){delete extra.gbNamePick;notice('');gbEditName(q.key)}
  else toast(L('请点选图中的点','Pick a marked point'));
  return true
 }
 const n=gbDraggableTag(p);
 if(n){
  if(n.pointKey)gbEditName(n.pointKey);
  else if(n.manual)gbClearPositions(n.key);
  else toast(L('按住标签拖动，点一下还原自动位置','Drag the label to move it. Click to reset.'));
  return true
 }
 if(p.shift){
  const q=gbPointAt(p);
  if(q){gbEditName(q.key);return true}
 }
 return false
}
function gbOutsidePosition(q,scene){
 for(const t of scene.links){
  if(t.hits.length!==2||!t.n.item.segments)continue;
  const [a,b]=t.hits;
  if(![a,b,t.p].some(v=>locDist(v,q)<1e-7))continue;
  const dx=q.x-(a.x+b.x+t.p.x)/3,dy=q.y-(a.y+b.y+t.p.y)/3;
  return (abs(dy)>.45*abs(dx)?dy>0?'n':'s':'')+(abs(dx)>.45*abs(dy)?dx>0?'e':'w':'')
 }
}
function gbPointMarks(scene){
 const b=S.board,pin=extra.gbPin;
 for(const q of scene.list){
  const list=q.keys.map(key=>scene.records.get(key));
  const shown=list.find(r=>r.kind==='fixed')||list.find(r=>r.kind==='center'&&(r.owner.conic.circ?r.owner.data.focus:b.centers)||
   r.kind==='focus'&&(r.owner.data.focus||gbDemoShows(r.owner))||r.kind==='probe'||r.kind==='vertex'&&b.vertices||r.kind==='given'&&S.tool==='shift'&&r.owner.id===b.curve||r.kind==='single'||r.kind==='fixed');
  const located=pin&&locDist(pin,q)<1e-7;
  const on=q.name&&(!q.secondary||b.coords)||shown||q.custom||located;
  if(!on)continue;
  const focus=shown?.kind==='focus',centre=shown?.kind==='center';
  const hue=shown?.kind==='probe'?'#008372':located?'#07856c':shown?.kind==='fixed'?shown.owner.item.color:q.name?'#213451':focus?'#8154be':shown?.owner?.item.color||'#1954ad';
  graphDot(q.x,q.y,hue,'','ne',!q.name||located||shown?.kind==='fixed');
  if(shown?.kind==='fixed'&&S.board.selected===shown.owner.id)circ(G.x(q.x),G.y(q.y),9.5,null,hue,1.6);
  const text=gbPointText(q);
  if(text)gbTag(q.key,G.x(q.x),G.y(q.y),text,'#23324b',gbOutsidePosition(q,scene)||(centre?'sw':focus?'s':q.x>S.view.x?'ne':'sw'),false,q.key,b.names?q.pointName:'')
 }
 if(pin&&!scene.list.some(q=>locDist(pin,q)<1e-7)){
  const text=[b.names&&pin.label,(pin.cross?b.coords:b.special)&&pointCanvas(pin)].filter(Boolean).join(' ');
  graphDot(pin.x,pin.y,'#07856c',text,'ne',true)
 }
}
