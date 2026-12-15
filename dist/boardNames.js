'use strict';
// A label belongs to the geometry that produced the point. Neither a
// rounded coordinate nor the point's position in the sidebar is its ID.
function gbPointKey(n,role){return 'p_'+n.id+'_'+role}
function gbNoteId(id){return id<0?'j'+(-id):String(id)}
function gbPairKey(pair,role){return 'p_'+gbNoteId(pair.a.id)+'_'+gbNoteId(pair.b.id)+'_'+role}
function gbIndex(i){return String(i).replace(/\d/g,x=>'₀₁₂₃₄₅₆₇₈₉'[+x])}
function gbNameInput(s){return s.trim().normalize('NFC').replace(/['‘’]/g,'′').replace(/\s+/g,' ')}
function gbNameAllowed(s){
 return typeof s==='string'&&s.length>0&&[...s].length<=12&&/^[\p{L}\p{N}][\p{L}\p{N}\p{M}_.′″‴· -]*$/u.test(s)
}
function gbCheckNotes(b,bad){
 for(const k of ['names','vertices'])if(b[k]!==undefined&&typeof b[k]!=='boolean')bad();
 if(b.tags===undefined)return;
 if(!b.tags||typeof b.tags!=='object'||Array.isArray(b.tags)||Object.keys(b.tags).length>5000)bad();
 for(const [key,v] of Object.entries(b.tags)){
  if(!/^(?:p|eq|len|angle|lab|given|grip)_[a-zA-Z0-9_]{1,85}$/.test(key)||
    !v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).some(k=>!['name','dx','dy','ax','ay'].includes(k)))bad();
  if(v.name!==undefined&&(!gbNameAllowed(v.name)||!(key.startsWith('p_')||key.startsWith('lab_'))))bad();
  for(const [x,y,limit] of [['dx','dy',1e5],['ax','ay',1e9]]){
   if(v[x]===undefined&&v[y]===undefined)continue;
   if(![v[x],v[y]].every(t=>finite(t)&&abs(t)<=limit))bad()
  }
 }
}
function gbPurgeTags(id){
 for(const k of Object.keys(S.board.tags)){
  if(k.startsWith('lab_')&&!k.startsWith('lab_'+id+'_'))continue;
  const parts=k.split('_');
  if([String(id),gbNoteId(gbPartId(id,0)),gbNoteId(gbPartId(id,1))].some(v=>v===parts[1]||v===parts[2]))delete S.board.tags[k]
 }
}
function gbRegisterPoint(scene,q,key,kind,role,base,owner,weight){
 if(!key||scene.records.has(key))return;
 const rec={q,key,kind,role,base,owner,weight};
 scene.records.set(key,rec);q.keys.push(key)
}
function gbResolveNames(scene){
 const notes=S.board.tags,used=new Set();
 // A new intersection formed by the line itself must not rename its parents.
 const sources=new Set();
 for(const n of compiled.gbBindingOrder||[]){
  if(n.paused||!gbVisible(n.item)||S.showLine===false)continue;
  n.item.binding.forEach((ref,i)=>sources.add(gbSourceKey(ref,n.bindingSlots[i]??ref.index)))
 }
 const points=[];
 for(const q of scene.points){
  const records=q.keys.map(k=>scene.records.get(k));
  const score=r=>(notes[r.key]?.name?1000:notes[r.key]?.dx!=null?100:0)+(sources.has(r.key)?50:0)+r.weight;
  const chosen=records.reduce((a,b)=>score(a)>=score(b)?a:b);
  q.key=chosen.key;q.custom=notes[chosen.key]?.name||'';
  if(q.custom)used.add(q.custom);
  q.pointName=q.custom||chosen.base||'';
  q.role=chosen.role;
  points.push(q)
 }
 // User names win. If A is renamed B, an automatically named B gets
 // a different free letter without overwriting either point's settings.
 const addName=q=>{
  if(q.pointName&&!q.custom){
   let name=q.pointName;
   if(used.has(name)){
    let i=0;
    if(q.name){do{name=gbKey(i++)}while(used.has(name))}
    else{
     const stem=q.pointName.replace(/[₀-₉]+$/,'')||q.pointName;
     do{name=stem+gbIndex(++i+1)}while(used.has(name))
    }
   }
   used.add(name);q.pointName=name
  }
  if(q.name)q.name=q.pointName;
  q.label=q.role+(q.pointName?' '+q.pointName:'')
 };
 for(const q of points)if(!q.name&&['center','focus'].includes(q.kind))addName(q);
 for(const q of points)if(q.name||!['center','focus'].includes(q.kind))addName(q);
 scene.list=points.sort((a,b)=>Number(!!b.name)-Number(!!a.name)||b.weight-a.weight)
}
function gbNamed(key,fallback){
 return S.board.tags[key]?.name||cache.gb?.records.get(key)?.q.pointName||fallback
}
function gbShowPointCoords(q){
 const b=S.board;
 if(q.kinds.includes('fixed'))return b.special;
 if(q.kinds.includes('vertex')&&b.vertices)return true;
 if(q.name)return b.coords;
 if(q.kinds.includes('vertex'))return false;
 if(q.kinds.includes('center'))return b.special&&b.centers;
 if(q.kinds.includes('focus'))return b.special&&b.foci;
 return b.special
}
function gbPointText(q,coords=gbShowPointCoords(q)){
 return [S.board.names&&q.pointName,coords&&pointCanvas(q,4)].filter(Boolean).join(' ')
}
function gbPointForNote(key){
 return S.board.lesson?cache.labPoints?.find(q=>q.key===key):cache.gb?.records.get(key)?.q
}
function gbEditablePoints(){
 return S.board.lesson?cache.labPoints||[]:cache.gb?.list||[]
}
function gbClearPositions(key){
 const items=Object.entries(S.board.tags).filter(([k,v])=>(!key||k===key)&&v.dx!=null);
 if(!items.length)return;
 saveUndo();
 for(const [k,v] of items){
  if(v.name)S.board.tags[k]={name:v.name};else delete S.board.tags[k]
 }
 modal.close();hover=null;delete extra.geoTap;requestDraw();persist()
}
function gbEditName(key,draft){
 const list=gbEditablePoints(),q=gbPointForNote(key)||list[0];
 if(!q)return toast(L('画板上还没有可命名的点','There are no points to name yet'));
 const b=S.board,notes=b.tags;
 const groups=[
  [L('交点与切点','Intersections and contacts'),p=>!!p.name],
  [L('顶点与端点','Vertices and tips'),p=>!p.name&&p.kinds.includes('vertex')],
  [L('特殊点','Other key points'),p=>!p.name&&!p.kinds.includes('vertex')]
 ];
 const select=groups.map(([title,filter])=>{
  const cells=list.filter(filter).map(p=>{
   const owner=cache.gb?.records?.get(p.key)?.owner;
   const prefix=owner?gbName(owner)+' · ':'';
   const text=prefix+p.label+'  '+coordText(p.x,p.y,4);
   return `<option value="${p.key}" ${q===p?'selected':''} data-no-i18n>${esc(text)}</option>`
  }).join('');
  return cells?' <optgroup label="'+title+'">'+cells+'</optgroup>':''
 }).join('');
 const any=Object.values(notes).some(v=>v.dx!=null);
 const panel=`<div class="gb-edit-note" data-key="${q.key}">
  <label class="field">${L('选择点','Point')}<select id="gbLabelSelect">${select}</select></label>
  <div class="gb-note-set"><button data-act="gbPickPoint" class="tiny-action">${I('mouse-pointer-2',15)}${L('从图上选点','Pick on graph')}</button>${gbEditOptions(q).length?button('gbSetPoint:'+q.key,'square-pen',L('设置坐标','Coordinates'),'tiny-action'):''}<span>${pointReading(q,5)}</span></div>
  <label class="field">${L('点名','Name')}<input id="gbPointName" data-no-i18n spellcheck="false" autocomplete="off" maxlength="24" placeholder="${L('留空恢复默认','Leave blank for automatic naming')}" value="${esc(draft??q.pointName)}"></label>
  <div class="gb-name-presets">${['A','B','C','P','Q','M','N','F₁'].map(x=>button('gbUseName:'+x,'',x)).join('')}${button('gbUseName','',L('默认','Auto'))}</div>
  <div id="gbNameError" role="alert" class="danger"></div>
  <p class="small">${L('点标签可改名，拖动标签可避开图线。关闭坐标后仍可显示点名。','Click a label to rename a point. Drag it to move the text. Names can stay visible without coordinates.')}</p>
  <div class="gb-note-reset">${gbResetButtons(q.key,any)}</div>
 </div>
 <div class="dialog-foot">${button('close','','取消','outline')+button('gbSaveName','check',L('保存点名','Save name'),'primary')}</div>`;
 showDialog(L('点名与标注','Point labels'),panel,false,()=>gbEditName(q.key,$('gbPointName')?.value));
 $('gbLabelSelect').onchange=e=>gbEditName(e.target.value);
 const input=$('gbPointName');
 input.oninput=()=>$('gbNameError').textContent='';
 if(!mobile()){input.focus();input.select()}
}
function gbResetButtons(key,any){
 return [button('gbAutoLabel:'+key,'rotate-ccw',L('还原此标签位置','Reset position'),'tiny-action').replace('<button ','<button '+(S.board.tags[key]?.dx!=null?'':'disabled ')),
  button('gbAutoLabel','layout-grid',L('全部自动排布','Reset all positions'),'tiny-action').replace('<button ','<button '+(any?'':'disabled '))].join('')
}
function gbNameAvailable(key,name){
 if(S.board.lesson)return !gbEditablePoints().some(p=>p.key!==key&&p.pointName===name);
 return !gbPointNameError(name,key)
}
function gbSaveName(){
 const key=modal.querySelector('.gb-edit-note')?.dataset.key,q=gbPointForNote(key);
 if(!q)return;
 const name=gbNameInput($('gbPointName').value),warn=$('gbNameError');
 if(name&&!gbNameAllowed(name)){
  warn.textContent=L('使用 1 至 12 个字符，以字母、汉字或数字开头。支持下标与撇号。','Use 1 to 12 characters starting with a letter or number. Subscripts and primes are allowed.');return
 }
 if(name&&(gbEditablePoints().some(p=>p!==q&&p.custom===name)||!gbNameAvailable(key,name))){
  warn.textContent=L('另一点已使用此名称。','Another point already uses this name.');return
 }
 const b=S.board;
 const value=name===q.pointName?q.custom:name|| (key.endsWith('_fixed')?gbFixedNext():'');
 if(value!==q.custom||name&&!b.names){
  saveUndo();
  const note=b.tags[key]??={};
  if(value)note.name=value;else delete note.name;
  if(!Object.keys(note).length)delete b.tags[key];
  if(name)b.names=true;
  modal.close();render()
 }else modal.close()
}
Object.assign(actions,{
 gbNames:key=>gbEditName(key),gbSaveName,
 gbUseName(value){const input=$('gbPointName');input.value=value||'';input.focus();input.select();$('gbNameError').textContent=''},
 gbAutoLabel:key=>gbClearPositions(key),
 gbPickPoint(){
  modal.close();extra.gbNamePick=true;hover=null;closeMotionTag();
  notice(L('点选要命名的点，按 Esc 退出。','Select a point to name. Esc cancels.'));
  requestDraw()
 }
});
