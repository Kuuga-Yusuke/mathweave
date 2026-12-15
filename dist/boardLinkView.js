'use strict';
// Visibility is independent of the geometric calculation. A triangle clips
// only its base and two sides, leaving the source equation and clips intact.
function gbTriangleMasks(item){
 return S.board?.items.some(v=>v.kind==='join'&&v.triangle&&v.curveId===item.id&&!v.keepCurve)
}
function gbJoinClips(scene){
 for(const n of compiled.gb){
  const v=n.item;
  if(!n.join||!v.triangle)continue;
  const l=gbNode(v.lineId),c=gbNode(v.curveId);
  if(!scene.nodes.includes(l)||!c?.conic||!l.line)continue;
  l.clip=gbCachedPair(c,l,scene.view).hits
 }
}
function gbLinkVisible(v,i){
 return !(i?v.hideB:v.hideA)
}
function gbLinkLabels(v){return v.equations??S.board.equations}
function gbVisibleParts(t){
 return t.parts.filter(p=>gbLinkVisible(t.n.item,p.index))
}
function gbLinkEndpoints(scene,add){
 for(const t of scene.links){
  if(scene.pairs.includes(t.pair))continue;
  for(const part of gbVisibleParts(t)){
   const key=gbPairKey(t.pair,'cross'+part.index),name=gbKey(part.index);
   const q=add(part.to,'intersection',L('联动端点','Linked endpoint'),[part],false,8,key,name,{a:t.curve.id,b:t.line.id,index:part.index});
   if(q&&!q.name){q.name=name;scene.cross.push(q)}
  }
 }
}
function gbJoinDisplay(n,compact=false){
 const v=n.item;
 const style=v.triangle?'triangle':v.segments?'segments':'lines';
 const modes=[['lines',L('完整直线','Lines')],['segments',L('只看线段','Segments')],['triangle',L('只看三角形','Triangle')]];
 const group='<div class="gb-link-modes">'+modes.map(([mode,title])=>
  '<button class="'+(mode===style?'on':'')+'" aria-pressed="'+(mode===style)+'" data-act="'+
  ('gbLinkMode:'+n.id+':'+mode)+'">'+title+'</button>').join('')+'</div>';
 const caption='<label class="check">'+L('标出联动线方程','Label linked lines')+
  '<input type="checkbox" data-link-equations="'+n.id+'" '+(gbLinkLabels(v)?'checked':'')+'></label>';
 return '<div class="gb-link-options'+(compact?' compact':'')+'">'+group+caption+'</div>'
}
function gbJoinRows(n){
 const t=n.info,v=n.item;
 const eye=(item,text)=>{
  const on=gbVisible(item);
  return button('gbEye:'+item.id,on?'eye':'eye-off',text,on?'on':'',(on?L('隐藏','Hide '):L('显示','Show '))+text,14)
 };
 const parents='<div class="gb-link-eyes">'+eye(t.curve.item,gbKindLabel(gbEffective(t.curve)))+
   eye(t.line.item,L('割线','Secant'))+eye(v,L('联动线','Links'))+'</div>';
 const lines=t.parts.map(a=>{
  const on=gbLinkVisible(v,a.index),title=(on?L('隐藏 ','Hide '):L('显示 ','Show '))+a.title;
  return '<div class="gb-link-formula'+(on&&gbVisible(v)?'':' muted')+'"><b data-no-i18n>'+esc(a.title)+'</b>'+
   '<span>'+K(gbLineTex(a.line))+'</span>'+ib('gbPartEye:'+v.id+':'+a.index,on?'eye':'eye-off',title,'',16)+'</div>'
 }).join('');
 return gbJoinValue(n)+parents+lines
}
function gbSetLinkMode(id,mode){
 const v=gbItem(+id);if(v?.kind!=='join')return;
 saveUndo();v.triangle=mode==='triangle';v.segments=mode!=='lines';
 delete v.keepCurve;
 render()
}
function gbPartEye(id,index){
 const v=gbItem(+id);if(v?.kind!=='join')return;
 saveUndo();
 const k=+index?'hideB':'hideA';v[k]=!v[k];
 if(!v[k]){v.hidden=false;S.showLine=true}
 render()
}
document.addEventListener('change',e=>{
 const id=e.target.dataset.linkEquations;
 if(!id||!gbEnabled())return;
 const v=gbItem(+id);if(v?.kind!=='join')return;
 saveUndo();v.equations=e.target.checked;redraw();persist()
});
function gbJoinPick(){
 const pair=gbJoinCandidates()[+$('gbJoinPair').value];
 if(!pair)return;
 const name=gbNameInput($('gbFixedName').value)||gbFixedNext(),error=gbPointNameError(name);
 if(error)return toast(error);
 modal.close();gbTool('pan');
 extra.gbPlotPoint={name,curve:pair.a.id,line:pair.b.id};
 notice(L('点选定点位置，自动连接两个交点。按 Esc 取消。','Pick the fixed point to connect both intersections. Esc cancels.'));
 requestDraw()
}
function gbClickJoinPoint(p){
 const d=extra.gbPlotPoint,pair=gbPairFor(gbNode(d.curve),gbNode(d.line));
 if(!pair||pair.visible?.length!==2)return gbTool('pan');
 if(pair.visible.some(q=>locDist(p,q)<1e-7))return toast(L('定点不能与交点重合。','Choose a point distinct from the intersections.'));
 const known=compiled.gb.find(t=>t.fixed&&locDist(t.fixed,p)<1e-7);
 delete extra.gbPlotPoint;
 gbMakeJoin(pair,known?.item,{name:d.name,p:{x:p.x,y:p.y}})
}
function gbPlacementTarget(p){
 const d=extra.gbPlotPoint;
 if(!d.targets||d.scene!==cache.gb.sig){
  d.scene=cache.gb.sig;d.targets=gbTargets(null);d.key='gbFixed';d.read=null
 }
 return gbPlace(d,p,p)
}
function gbPlacePreview(){
 if(!extra.gbPlotPoint||!hover||drag)return;
 const d=extra.gbPlotPoint,q=gbPlacementTarget({...hover,x:G.X(hover.px),y:G.Y(hover.py)});
 const pair=d.line&&gbPairFor(gbNode(d.curve),gbNode(d.line));
 if(pair)for(const p of pair.visible)segment(q.x,q.y,p.x,p.y,'#058276',1.6,[5,4]);
 const x=G.x(q.x),y=G.y(q.y);
 circ(x,y,10,'#0678651e','#048571',1.75);circ(x,y,4,'#048571','white',1.5);
 gbTag('grip_place',x,y,d.name+' '+pointCanvas(q,4),'#057361','ne',true)
}
Object.assign(actions,{gbLinkMode:gbSetLinkMode,gbPartEye,gbJoinPick});
