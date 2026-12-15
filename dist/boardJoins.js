'use strict';
// A fan of two lines is one board entry. Only references are saved, never
// last-frame endpoints. Resolve the primary cut once, before auxiliary
// intersections, so a moving secant cannot depend on its own result.
function gbJoinKeys(v){return [v.curveId,v.lineId,v.pointId]}
function gbJoinValid(v,items,bad){
 const keys=gbJoinKeys(v);
 for(const k of ['hideA','hideB','triangle','keepCurve','equations'])if(v[k]!=null&&typeof v[k]!=='boolean')bad();
 if(v.triangle&&!v.segments)bad();
 if(v.id<3||v.form||v.family||new Set(keys).size!==3||typeof v.segments!=='boolean'||
    v.case18!=null&&v.case18!==true)bad();
 for(const [i,id] of keys.entries()){
  const t=items.find(it=>it?.id===id);
  if(!t||t.kind==='join'||(i===2)!==(t.kind==='point'))bad()
 }
}
function gbPartId(id,i){return -2*id-i}
function gbPartOwner(id){return id<-2?Math.floor(-id/2):id}
function gbPartName(line){return line?.aux?line.title:gbName(line)}
function gbConnectors(scene,visible){
 scene.links=[];scene.aux=[];
 for(const n of compiled.gb)if(n.join){
  const v=n.item,[curve,line,point]=gbJoinKeys(v).map(gbNode);
  const pair=curve.conic&&line.line&&!line.paused?gbCachedPair(curve,line,scene.view):null,p=point.fixed;
  const info=n.info={n,curve,line,point,pair,p,parts:[],hits:[]};
  if(!pair?.cut||!curve.conic||!line.line){
   info.status=L('等待原曲线和割线恢复','Waiting for the original curve and secant');continue
  }
  info.hits=pair.hits.filter(q=>!visible.includes(line)||!gbClipped(line,q));
  for(const [i,q] of info.hits.entries()){
   const l=planeLine(p,q);
   if(!l||!finite(l.k+l.c))continue;
   const id=gbPartId(v.id,i);
   info.parts.push({id,aux:true,owner:n,item:v,index:i,line:l,clip:v.segments?[p,q]:null,from:p,to:q})
  }
  if(!info.hits.length)info.status=L('没有实交点，联动线暂时隐藏','No real intersections. Lines are paused.');
  else if(info.parts.length!==info.hits.length)info.status=L('定点与交点重合，无法确定该直线','Coincident points do not determine a line.');
  else if(info.hits.length===1)info.status=pair.cut.tangent?L('相切，两条联动线合一','Tangent. The two lines coincide.'):L('只有一个交点','One intersection');
  else if(gbSameLine(...info.parts))info.status=L('三点共线，两直线重合','Collinear points. The lines coincide.');
  if(!visible.includes(n)||S.showLine===false)continue;
  scene.links.push(info);
  for(const part of gbVisibleParts(info)){
   if(!v.segments&&!v.hideA&&part.index===1&&gbSameLine(...info.parts))continue;
   // A hidden reference point must not reappear as the intersection
   // of its own two connectors.
   for(const other of scene.nodes.concat(scene.aux)){
    if(other.owner===n||other===line)continue;
    const pair=gbPair(other,part);
    pair.aux=true;scene.pairs.push(pair)
   }
   scene.aux.push(part)
  }
 }
}
function gbSameLine(a,b){
 if(!a||!b)return false;
 const q=normalLine(a.line),r=normalLine(b.line);
 return abs(q.nx*r.ny-q.ny*r.nx)<1e-10
}
function gbJoinNames(scene){
 for(const n of compiled.gb)if(n.info?.pair){
  const info=n.info;
  const start=gbFixedName(info.point);
  for(const part of info.parts){
   const end=gbNamed(gbPairKey(info.pair,'cross'+part.index),gbKey(part.index));
   part.title=start+end
  }
 }
}
function gbJoinDescription(n){
 const t=n.info;
 if(!t)return '';
 if(t.parts.length)return t.parts.map(a=>a.title).join(english?', ':'、');
 return t.status||''
}
function gbJoinAngles(info){
 if(!info||info.parts.length!==2)return;
 const c=info.curve.conic,O={x:c.h,y:c.k},P=info.p;
 if(locDist(O,P)<1e-8)return;
 const base=Math.atan2(O.y-P.y,O.x-P.x);
 const delta=info.parts.map(({to:t})=>gbMod(Math.atan2(t.y-P.y,t.x-P.x)-base+PI,TAU)-PI);
 return {base,delta,O,P}
}
function gbJoinValue(n){
 const t=n?.info;if(!t)return '';
 const {parts,status}=t;
 const number=x=>pretty(abs(x)<5e-11?0:x,5);
 const slope=part=>part.line.vertical?L('不存在','undefined'):number(part.line.k);
 const pair=parts.length===2,valid=pair&&!parts.some(a=>a.line.vertical);
 const sum=valid?parts[0].line.k+parts[1].line.k:null;
 const values=parts.map((a,i)=>'<span data-no-i18n>k<sub>'+esc(a.title)+'</sub> = '+slope(a)+
  '</span>').join('');
 return '<div class="gb-join-values">'+values+(valid?'<b>'+L('斜率和 ','Slope sum ')+number(sum)+'</b>':'')+
  (status?'<small>'+status+'</small>':'')+'</div>'
}
function gbJoinButton(pair){
 const found=compiled.gb.find(n=>n.join&&n.item.curveId===pair.a.id&&n.item.lineId===pair.b.id&&gbVisible(n.item));
 const text=found?gbJoinDescription(found):L('联动连线','Link to point');
 return button(found?'gbPick:'+found.id:'gbJoinSetup:'+pair.a.id+':'+pair.b.id,'gbLink',text||L('联动','Link'),'tiny-action',L('由定点连接两个交点','Link a fixed point to both intersections'),14)
}
function gbJoinInspector(n){
 const v=n.item,bound=gbItem(v.lineId)?.binding;
 return '<div id="gbInspector" class="gb-inspector gb-join">'+
  '<div class="between"><strong>'+L('联动连线','Linked lines')+'</strong>'+ib('gbJoinSetup:'+v.curveId+':'+v.lineId,'plus',L('连接另一点','Connect another point'),'blue',16)+'</div>'+
  '<div id="gbJoinLive"></div>'+gbJoinDisplay(n)+
  row(button('gbPick:'+v.lineId,'line',bound?L('查看绑定','View binding'):L('调整割线','Adjust secant'),'tiny-action')+button('gbPick:'+v.pointId,'point',L('查看定点','Select point'),'tiny-action'), 'gb-buttons')+
  '<p class="small">'+(bound?L('割线已绑定。移动原图形或定点，两条连线会跟着变化。','This secant is bound. Move a source object or the fixed point to update both lines.'):L('转动割线或移动定点，两条线会重新连接到交点。删除原对象会同时移除联动线，可撤销。','Change the secant or move the point to update both lines. Deleting an input removes its links. Undo restores them.'))+'</p></div>'
}
function gbJoinCandidates(){
 return (cache.gb?.pairs||[]).filter(p=>!p.aux&&p.cut&&p.visible.length===2)
}
function gbJoinSetup(curve,line,point,draft){
 const pairs=gbJoinCandidates();
 if(!pairs.length)return toast(L('请先让直线与圆锥曲线交于两点。','First draw a line that cuts a conic twice.'));
 const original=pairs.find(p=>p.a.id===+curve&&p.b.id===+line)||gbPairFor(gbShape(),gbRuler());
 const pair=pairs.includes(original)?original:pairs[0],fixed=compiled.gb.filter(n=>n.fixed);
 const known=fixed.find(n=>n.id===+point)||fixed.find(n=>gbVisible(n.item))||fixed[0];
 const existing=compiled.gb.find(n=>n.join&&n.item.curveId===pair.a.id&&n.item.lineId===pair.b.id);
 if(!draft&&known&&(fixed.length===1||+point)&&(pairs.length===1||+curve)&&!existing&&!pair.visible.some(q=>locDist(q,known.fixed)<1e-7)){
  return gbMakeJoin(pair,known.item)
 }
 const selected=draft?.point??(existing&&!point?'':known?.id||'');
 const name=draft?.name??(gbPointNameError('M')?gbFixedNext():'M');
 const options=pairs.map((p,i)=>{
  const ab=p.visible.map((q,j)=>gbNamed(gbPairKey(p,'cross'+j),gbKey(j))).join('、');
  return '<option value="'+i+'" '+(p===pair?'selected':'')+'>'+esc(gbName(p.a)+' × '+gbName(p.b)+'　'+ab)+'</option>'
 }).join('');
 const opts=fixed.map(n=>'<option value="'+n.id+'" '+(+selected===n.id?'selected':'')+'>'+esc(gbFixedName(n)+' '+coordText(n.fixed.x,n.fixed.y,4))+'</option>').join('');
 const o=pair.a.conic,defaultX=+(o.h+Math.max(o.a,o.b)*1.45).toFixed(1);
 const html=`<div class="gb-coord-dialog gb-join-dialog">
  <label class="field">${L('连接哪两个交点','Intersections')}<select id="gbJoinPair">${options}</select></label>
  <label class="field">${L('从哪个定点出发','Fixed point')}<select id="gbJoinPoint">${opts}<option value="" ${selected?'':'selected'}>${L('＋ 新建定点','＋ New point')}</option></select></label>
  <div class="gb-point-dialog" id="gbJoinNew"><label class="field">${L('点名','Name')}<input id="gbFixedName" data-no-i18n value="${esc(name)}" maxlength="24" autocomplete="off"></label>
  ${gbQuickFields('point',L('坐标','Point'),{x1:defaultX,y1:o.k})}</div>
  ${button('gbJoinPick','mouse-pointer-2',L('在图上选定点','Pick point on graph'),'outline full')}
  <div class="gb-point-preview" id="gbJoinPreview"  aria-live="polite"></div>
  <p class="small">${L('改变割线斜率，两条直线始终经过定点和各自的交点。','As the secant turns, both lines continue to pass through the fixed point and their respective intersections.')}</p>
  ${button('gbCase18','book-open',L('试一试 · 2018 全国Ⅰ卷理科第 19 题','Try 2018 Paper I, Science Q19'),'tiny-action')}
 </div>
 <div class="dialog-foot">${button('close','','取消','outline')+button('gbJoinApply','gbLink',L('连接两点','Connect both'),'primary')}</div>`;
 showDialog(L('联动连线','Link intersections'),html,false,()=>{
  const p=pairs[+$('gbJoinPair').value];
  gbJoinSetup(p.a.id,p.b.id,0,{point:$('gbJoinPoint').value,name:$('gbFixedName').value,values:$$('[data-gb-value]',modal).map(x=>x.value)})
 });
 const inputs=$$('[data-gb-value]',modal);
 inputs.forEach((el,i)=>{if(draft?.values)el.value=draft.values[i];el.onpaste=gbPastePoint;el.onfocus=()=>el.select()});
 modal.querySelector('.gb-join-dialog').oninput=gbJoinPreview;gbJoinPreview()
}
function gbJoinPreview(){
 const pair=gbJoinCandidates()[+$('gbJoinPair').value],node=gbNode(+$('gbJoinPoint').value);
 const args=gbReadArgs();
 const name=node?gbFixedName(node):gbNameInput($('gbFixedName').value)||gbFixedNext();
 $('gbJoinNew').hidden=!!node;
 const p=node?.fixed||(args&&{x:args.x1,y:args.y1});
 let error=!node&&(gbPointNameError(name)||(!p&&L('请填写有效坐标。','Enter valid coordinates.')));
 if(!error&&!node&&compiled.gb.some(n=>n.fixed&&locDist(n.fixed,p)<1e-7))error=L('此处已有定点，请从列表选择。','Choose the existing point at this position.');
 if(!error&&pair?.visible.some(t=>locDist(t,p)<1e-7))error=L('定点不能与交点重合。','Choose a point distinct from the intersections.');
 modal.querySelector('[data-act="gbJoinApply"]').disabled=!!error||!pair;
 const names=pair?.visible.map((q,i)=>name+gbNamed(gbPairKey(pair,'cross'+i),gbKey(i)))||[];
 $('gbJoinPreview').textContent=error||L('联动直线 ','Linked lines ')+names.join(english?' & ':'、');
 if(!error&&pair)return {pair,name,node,p}
}
function gbMakeJoin(pair,point,created){
 const b=S.board;
 const existing=b.items.find(v=>v.kind==='join'&&v.pointId===point?.id&&v.curveId===pair.a.id&&v.lineId===pair.b.id);
 if(existing){
  if(modal.open)modal.close();
  if(existing.hidden)gbEye(existing.id);
  return gbSelect(existing.id,'pan',true)
 }
 if(b.items.length+(point?1:2)>48)return toast(L('画板空间不足','Not enough room on this board'));
 saveUndo();
 if(!point){
  const {name,p}=created;
  point=gbInsert({kind:'point',...p},{},false);
  b.tags[gbPointKey(point,'fixed')]={name};b.names=true
 }
 gbInsert({kind:'join',curveId:pair.a.id,lineId:pair.b.id,pointId:point.id,segments:false},{width:2.35},false);
 if(modal.open)modal.close();
 b.line=b.selected=pair.b.id;b.curve=pair.a.id;S.tool=gbLocked(pair.b.item)||pair.b.model||pair.b.item.binding?'pan':'line';
 render();extra.gbPicked=b.line;
 if(!gbVisible(point))toast(L('定点已隐藏，联动线仍会更新','The hidden point still drives both lines'));
 else if(G.x(point.x)<12||G.x(point.x)>W-12||G.y(point.y)<77||G.y(point.y)>H-42)gbFit(true);
 else if(pair.b.item.binding)notice(L('割线已绑定。移动原图形，观察两条联动线。','The secant is bound. Move a source object to update the links.'),3200);
 else notice(L('拖动割线，观察两条联动直线。','Drag the secant to move both linked lines.'),3200)
}
Object.assign(actions,{
 gbJoinSetup:(a,b)=>gbJoinSetup(a,b),
 gbJoinFixed:id=>gbJoinSetup(null,null,id),
 gbJoinApply(){const d=gbJoinPreview();if(d)gbMakeJoin(d.pair,d.node?.item,d)},
 gbSegments(id){const v=gbItem(+id);gbSetLinkMode(id,v?.segments&&!v.triangle?'lines':'segments')}
});
