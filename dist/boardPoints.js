'use strict';
// Fixed points live in the object list. Named labels and snap targets are
// views of that object. A hidden point still defines any line pinned to it.
function gbFixedName(n){return S.board.tags[gbPointKey(n,'fixed')]?.name||'P'+gbIndex(n.id)}
function gbFixedNext(){
 const used=new Set([...gbEditablePoints().map(q=>q.pointName),...Object.values(S.board.tags).map(v=>v.name)]);
 for(const name of ['P','Q','R','S','T'])if(!used.has(name))return name;
 let i=1;while(used.has('P'+gbIndex(i)))i++;
 return 'P'+gbIndex(i)
}
function gbPointNameError(name,key){
 if(!gbNameAllowed(name))return L('名称须以字母、汉字或数字开头，最多 12 个字符。','Start with a letter or number. Use up to 12 characters.');
 for(const [k,v] of Object.entries(S.board.tags)){
  if(key!==k&&name===v.name&&k.startsWith('p_'))return L('另一点已使用此名称。','Another point already uses this name.')
 }
}
function gbNewPoint(draft){
 if(S.board.items.length>=48)return toast(L('画板已满','The board is full'));
 const name=draft?.name??gbFixedNext();
 const tabs=[...gbInputKinds,'point'].map(k=>button('gbQuick:'+k,'',gbKindLabel(k),k==='point'?'active':'')).join('');
 const fields=gbQuickFields('point',L('坐标','Point'),{x1:Math.round(S.view.x),y1:Math.round(S.view.y)});
 const html=`<div class="gb-point-dialog">
  <div class="gb-kinds">${tabs}</div>
  <label class="field">${L('点名','Name')}<input id="gbFixedName" value="${esc(name)}" autocomplete="off" spellcheck="false" data-no-i18n maxlength="24"></label>
  ${fields}
  <div class="gb-point-preview" id="gbPointPreview" aria-live="polite"></div>
  <p class="small">${L('可以粘贴整对坐标，如 P（√2，3/2）。画直线时可吸附到定点。隐藏定点后，经过它的直线仍然保留。','Paste a coordinate pair such as P(√2, 3/2). Lines snap to visible points and remain when you hide the point.')}</p>
 </div>
 <div class="dialog-foot">${button('close','','取消','outline')+button('gbPlotPoint','mouse-pointer-2',L('图上取点','Pick on graph'),'outline')+button('gbSaveFixed','plus',L('添加定点','Add point'),'primary')}</div>`;
 showDialog(L('绘制定点','Plot a point'),html,false,()=>gbNewPoint({name:$('gbFixedName')?.value,values:$$('[data-gb-value]',modal).map(el=>el.value)}));
 const inputs=$$('[data-gb-value]',modal);
 inputs.forEach((el,i)=>{
  if(draft?.values)el.value=draft.values[i];
  el.onpaste=gbPastePoint;el.onfocus=()=>el.select()
 });
 for(const el of [...inputs,$('gbFixedName')])el.oninput=gbPreviewFixed;
 gbPreviewFixed();if(!mobile())inputs[0].focus()
}
function gbPreviewFixed(){
 const name=gbNameInput($('gbFixedName').value)||gbFixedNext(),args=gbReadArgs();
 const err=gbPointNameError(name),warn=err||(!args&&L('请输入有效坐标，绝对值不超过一千万。','Use valid coordinates with absolute values up to ten million.'));
 modal.querySelector('[data-act="gbPlotPoint"]').disabled=!!err;
 modal.querySelector('[data-act="gbSaveFixed"]').disabled=!!warn;
 $('gbPointPreview').innerHTML=warn?'<span class="danger">'+esc(warn)+'</span>':'<b data-no-i18n>'+esc(name)+'</b>　'+pointReading({x:args.x1,y:args.y1},6);
 return {name,args,warn}
}
function gbAddPoint(name,p){
 if(!locFinite(p)||Math.max(abs(p.x),abs(p.y))>1e7)return toast(L('坐标超出范围','Coordinates out of range'));
 const existing=compiled.gb.find(n=>n.fixed&&locDist(n.fixed,p)<1e-7);
 if(existing){
  modal.close();delete extra.gbPlotPoint;notice('');
  if(!gbVisible(existing.item))gbEye(existing.id);
  gbSelect(existing.id,'pan',true);gbBringIntoView(gbCurrent());toast(L('这里已有定点，已选中','Selected the existing point here'));return
 }
 const err=gbPointNameError(name);if(err)return toast(err);
 if(S.board.items.length>=48)return toast(L('画板已满','The board is full'));
 saveUndo();
 const item=gbInsert({kind:'point',x:p.x,y:p.y});
 S.board.tags[gbPointKey(item,'fixed')]={name};
 S.board.names=true;
 modal.close();render(true);extra.gbPicked=item.id;gbBringIntoView(gbCurrent())
}
function gbFixedInspector(n){
 const hidden=!gbVisible(n.item),locked=gbLocked(n.item);
 const key=gbPointKey(n,'fixed');
 const head='<div class="gb-head"><span class="model-badge" style="--series:'+n.item.color+'" data-no-i18n>'+esc(gbName(n))+'</span><span id="gbFixedNow" class="grow">'+pointCanvas(n.fixed,6)+'</span>'+
  ib('gbLock:'+n.id,locked?'lock-keyhole':'lock-keyhole-open',locked?L('解锁定点','Unlock point'):L('锁定定点','Lock point'),locked?'blue':'',16)+'</div>';
 const actions=(locked?'':button('gbSetPoint:'+key,'square-pen',L('设置坐标','Coordinates'),'tiny-action'))+
  (hidden?'':button('gbNames:'+key,'tag',L('改名','Rename'),'tiny-action'))+
  button('gbEye:'+n.id,hidden?'eye':'eye-off',hidden?L('显示','Show'):L('隐藏','Hide'),'tiny-action');
 const connect='<div id="gbLinkPoint"></div>';
 const draw=button('gbLineFrom:'+n.id,'line',L('过此点画直线','Draw line through point'),'outline');
 const help=L('再选一点确定直线。定点隐藏后直线仍保留，移动定点时直线跟随。','Pick a second point. The line follows this point even if it is hidden.');
 return '<div class="gb-inspector gb-fixed" id="gbInspector">'+head+row(actions,'gb-small')+draw+connect+'<p class="small">'+help+'</p></div>'
}
function gbInstallPointChoices(){
 const nodes=compiled.gb.filter(n=>n.fixed&&gbVisible(n.item));if(!nodes.length)return;
 for(const tuple of $$('.gb-quick .gb-tuple',modal)){
  const options=nodes.map(n=>'<option value="'+n.id+'" data-no-i18n>'+esc(gbFixedName(n)+' '+coordText(n.fixed.x,n.fixed.y,5))+'</option>').join('');
  const name=tuple.getAttribute('aria-label');
  tuple.insertAdjacentHTML('beforeend','<select class="gb-copy-point" aria-label="'+esc(name+L(' · 引用坐标',' · Copy coordinates'))+'"><option value="">'+L('填入定点坐标','Copy point coordinates')+'</option>'+options+'</select>');
  const el=tuple.querySelector('select');
  el.onchange=()=>{
   const n=gbNode(+el.value);if(!n?.fixed)return;
   $$('input',tuple).forEach((field,i)=>field.value=String(i?n.fixed.y:n.fixed.x));
   el.value='';gbPreviewQuick()
  }
 }
}
function gbSetPins(it,pins){
 if(pins.some(Boolean))it.pins=pins;else delete it.pins
}
function gbPinAt(p){
 return compiled.gb.find(n=>n.fixed&&gbVisible(n.item)&&locDist(n.fixed,p)<1e-7)?.id||null
}
function gbFixedAt(p){
 let best=p.touch?18:10,node;
 for(const n of compiled.gb)if(n.fixed&&gbVisible(n.item)){
  const d=locDist(p,n.fixed)*G.u;
  if(d<=best){node=n;best=d}
 }
 return node
}
function gbFixedChanges(n,q){
 if(!locFinite(q)||Math.max(abs(q.x),abs(q.y))>1e7)throw Error(L('坐标超出范围','Coordinates out of range'));
 if(compiled.gb.some(t=>t!==n&&t.fixed&&locDist(t.fixed,q)<1e-7))throw Error(L('这里已有另一个定点','A fixed point already exists here'));
 const changes=[];
 for(const line of compiled.gb){
  const {pins,ends}=line.item;if(!pins?.includes(n.id))continue;
  if(gbLocked(line.item))throw Error(L('请先解锁经过此点的直线','Unlock the line attached to this point first'));
  const next=ends.map((p,i)=>pins[i]===n.id?q:p),l=planeLine(...next);
  if(!l||!finite(l.k+l.c)||Math.max(abs(l.k),abs(l.c))>1e7)throw Error(L('直线的两点不能重合或超出绘制范围。','Use two distinct points within plotting range.'));
  changes.push({line,next,l})
 }
 return ()=>{
  Object.assign(n.item,{x:q.x,y:q.y});gbRefresh(n);
  for(const {line,next,l} of changes){gbAssignLine(line,l,next);gbRefresh(line)}
 }
}
function gbMovingPoint(n){
 const targets=gbTargets(n.id);
 targets.nodes=targets.nodes.filter(t=>!t.item.pins?.includes(n.id));
 targets.points=targets.points.filter(q=>!q.ids.some(id=>gbItem(id)?.pins?.includes(n.id)));
 return {key:'gbFixed',id:n.id,base:n.fixed,targets}
}
function gbDragFixed(n,d,p){
 const raw={x:d.base.x+p.x-d.start.x,y:d.base.y+p.y-d.start.y};
 const q=gbPlace(d,p,raw);
 try{
  gbFixedChanges(n,q)();
  if(S.board.selected!==n.id||S.tool!=='pan'){S.board.selected=n.id;S.tool='pan';paintPanel()}
  extra.gbPicked=n.id
 }catch(e){if(!d.warn){toast(e.message);d.warn=true}}
}
Object.assign(actions,{
 gbNewPoint:()=>gbNewPoint(),
 gbSaveFixed(){
  const {name,args,warn}=gbPreviewFixed();
  if(!warn)gbAddPoint(name,{x:args.x1,y:args.y1})
 },
 gbPlotPoint(){
  const {name}=gbPreviewFixed();if(gbPointNameError(name))return;
  modal.close();gbTool('pan');extra.gbPlotPoint={name};
  notice(L('在图上点选定点位置，按 Esc 取消。','Click to place the point. Esc cancels.'))
 },
 gbLineFrom(id){
  const n=gbNode(+id);if(!n?.fixed)return;
  gbTool('draw');
  extra.gbStart={...gbSnapLine(n.fixed,null),key:'gbDraft',pinned:n.id};
  notice(L('选择另一个点，确定过 ','Choose the other point for a line through ')+gbFixedName(n)+L(' 的直线。','.'));
  requestDraw()
 }
});


// For a line through one fixed point the intercept is dependent. A slope
// edit must keep that point even when the point itself has been hidden.
function gbRotatePinned(n){
 const v=n.item,pins=v.pins;if(!pins)return;
 const index=pins.findIndex(Boolean);if(index<0)return;
 const p=gbNode(pins[index]).fixed,old=v.ends[1-index];
 if(pins[1-index]){
  const l=planeLine(...v.ends);if(l)gbAssignLine(n,l,v.ends);
  return
 }
 const length=locDist(p,old),m=v.m;
 const u=v.vertical?0:1/Math.hypot(1,m),w=v.vertical?1:m*u;
 const t=((old.x-p.x)*u+(old.y-p.y)*w<0?-1:1)*length;
 const q={x:p.x+u*t,y:p.y+w*t};
 const c=v.vertical?p.x:p.y-m*p.x;
 if(!finite(c)||Math.max(abs(c),abs(q.x),abs(q.y))>1e7){
  const original=planeLine(...v.ends);if(original)gbAssignLine(n,original,v.ends);
  toast(L('坐标超出范围','Coordinates out of range'));return
 }
 v.c=c;v.ends[index]={...p};v.ends[1-index]=q
}
actions.gbUnpin=id=>{
 const v=gbItem(+id);if(!v?.pins||gbLocked(v))return;
 saveUndo();delete v.pins;render()
};
