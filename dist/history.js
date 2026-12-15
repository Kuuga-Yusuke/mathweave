'use strict';
// A local list of confirmed expressions. It is separate from undo, question
// progress and exported project files. Only plain text goes into storage.
const recentKey='mathscape.formulas.v1',recentLimit=30;
let recentInputs=[],recentLocal=true;
const inputFingerprint=s=>s.trim().replace(/\r\n?/g,'\n').replace(/[ \t]*([+\-*/^,()=<>{}\n])[ \t]*/g,'$1');
function readRecents(){
 try{
  const raw=localStorage.getItem(recentKey);
  if(!raw){recentInputs=[];recentLocal=true;return}
  let list;try{list=JSON.parse(raw)}catch{list=[]}
  recentLocal=true;
  recentInputs=Array.isArray(list)?list.filter(r=>r&&typeof r.text==='string'&&r.text.trim()&&r.text.length<=1600&&typeof r.mod==='string'&&Object.hasOwn(modules,r.mod)).slice(0,recentLimit).map(({text,mod})=>({text,mod})):[]
 }catch{recentLocal=false}
}
function saveRecents(){
 try{
  if(recentInputs.length)localStorage.setItem(recentKey,JSON.stringify(recentInputs));
  else localStorage.removeItem(recentKey);
  recentLocal=true
 }catch{recentLocal=false}
}
function rememberInput(text,mod){
 text=text.trim();if(!text||text.length>1600)return;
 const fingerprint=inputFingerprint(text);
 recentInputs=recentInputs.filter(v=>inputFingerprint(v.text)!==fingerprint);
 recentInputs.unshift({text,mod});recentInputs.length=Math.min(recentLimit,recentInputs.length);saveRecents();
 const quick=$('quickRecent');if(quick)quick.hidden=false
}
readRecents();
window.addEventListener('storage',e=>{
 if(e.key!==recentKey&&e.key!==null)return;
 readRecents();updateRecentTitle();if(recentOpen())renderRecents()
});
function recentTitle(){
 const label=L('历史输入','History');
 return '<div class="entry-heading"><b>'+K(editSpec.gb?'F(x,y)=0':editSpec.label||'f(x)')+'</b><span class="small entry-note">普通表达式 / LaTeX</span>'+
  '<button class="recent-btn" data-act="recents" id="recentToggle" aria-expanded="false" aria-controls="recentPanel" title="'+label+' · Alt + ↑ / ↓">'+I('history',16)+label+'<small id="recentTotal">'+recentInputs.length+'</small></button></div>'
}
function recentBody(){
 return '<section id="recentPanel" hidden><div class="recent-filter"><label>'+I('search',16)+'<input type="search" autocomplete="off" spellcheck="false" aria-label="'+L('搜索输入历史','Search formula history')+'" id="historySearch" aria-controls="recentList" aria-describedby="recentNavTip" placeholder="'+L('查找表达式','Find an expression')+'"></label>'+
   button('clearRecent','trash-2',L('清空历史','Clear all'),'tiny')+'</div><div id="recentAlert"></div><div id="recentNavTip" class="small"></div><div id="recentList"></div>'+
   '<div class="recent-note small" id="recentNote"></div><div class="dialog-foot">'+button('recents','arrow-left',L('返回输入','Back to input'),'light')+'</div></section>'
}
function recentOpen(){return !!$('recentPanel')&&!$('recentPanel').hidden}
function updateRecentTitle(){
 const el=$('recentTotal');if(el)el.textContent=recentInputs.length;
 const action=modal.querySelector('[data-act="clearRecent"]');if(action)action.disabled=!recentInputs.length;
 if($('recentNote'))$('recentNote').textContent=recentLocal?
    L('只保留本机最近 30 条确认过的输入。点选后可继续编辑，确认才会绘制。','The last 30 confirmed inputs stay on this device. Choose one to edit, then confirm to draw.'):
    L('浏览器未允许本地存储。本次使用期间仍可回填历史。','Local storage is unavailable. History still works in this session.');
 const quick=$('quickRecent');if(quick)quick.hidden=!recentInputs.length
}
function recentPreview(r){
 try{
   if(editSpec.gb)return gbInputRows(r.text).map(s=>K(gbParse(s).tex)).join('<br>');
   const route=detectPlaneInput(r.text,editSpec);
   if(route)return route.preview;
   const m=compile(r.text,editSpec.vars,!!editSpec.complex);
   return K(S.type==='polar'?m.tex.replace(/(?<![a-z])q(?![a-z])/g,'\\theta '):m.tex)
 }catch{return ''}
}
function browseHistory(key){
 const list=$('recentList'),rows=$$('.use-recent',list),field=$('historySearch');
 if(!rows.length)return;
 let i=rows.findIndex(item=>item.classList.contains('nav-current'));
 if(i>=0)rows[i].classList.remove('nav-current');
 i=key==='ArrowDown'?(i+1)%rows.length:(i<=0?rows.length-1:i-1);
 const item=rows[i];item.classList.add('nav-current');
 field.setAttribute('aria-activedescendant',item.id);
 item.scrollIntoView({block:'nearest'});
}
function renderRecents(){
 const list=$('recentList'),search=$('historySearch').value.trim().toLowerCase();
 const compact=s=>s.toLowerCase().replace(/\s+/g,'').replace(/−/g,'-').replace(/²/g,'^2').replace(/³/g,'^3').replace(/π|\\pi/g,'pi').replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/≠/g,'!=');
 const term=compact(search);
 const entries=recentInputs.map((r,i)=>({r,i})).filter(({r})=>!search||compact(r.text).includes(term)||(tr(modules[r.mod][0])+' '+modules[r.mod][0]).toLowerCase().includes(search));
 $('recentAlert').innerHTML='';updateRecentTitle();
 $('historySearch').removeAttribute('aria-activedescendant');
 $('recentNavTip').textContent=entries.length>0?L('↑ ↓ 选择　Enter 回填　Esc 返回','↑ ↓ Choose　Enter to use　Esc to go back'):'';
 list.scrollTop=0;
 list.innerHTML=entries.map(({r,i})=>{
   const nice=recentPreview(r);
   const name=tr(modules[r.mod][0]);
   const detail=nice?'':L(' · 在此处可能需要修改变量',' · May need different variables');
   return '<div class="recent-line"><button class="use-recent" id="recall-'+i+'" data-act="recall:'+i+'" aria-label="'+esc(L('回填 ','Use ')+r.text)+'" title="'+esc(r.text)+'">'+
      '<span class="recent-formula">'+(nice||'<code>'+esc(r.text)+'</code>')+'</span><small>'+esc(name+detail)+'</small></button>'+
      ib('forget:'+i,'x',L('删除这条输入','Remove this input'),'remove-recent',17)+'</div>'
 }).join('')||'<div class="history-empty">'+I('history',25)+'<b>'+(!recentInputs.length?L('还没有历史输入','No expressions yet'):L('没有匹配的表达式','No matching expressions'))+'</b><span class="small">'+(!recentInputs.length?L('确认绘制一次后，公式就会出现在这里。','Your first confirmed expression will appear here.'):L('换个关键词，或清空搜索框。','Try another search or clear the field.'))+'</span></div>';
}
function toggleRecents(open=!recentOpen(),focus=true){
 if(!$('recentPanel'))return;
 $('recentPanel').hidden=!open;$('entryBody').hidden=open;$('entryActions').hidden=open;
 $('recentToggle').setAttribute('aria-expanded',String(open));
 if(open){
   renderRecents();$('historySearch').oninput=renderRecents;
   if(focus&&!mobile())$('historySearch').focus()
 }else if(focus)formulaField()?.focus();
 modal.scrollTop=0
}
function recentDraft(){
 return {text:$('formula-entry').value,rows:editSpec.rows?readPieceInputs():null}
}
function loadInputDraft(draft){
 const raw=$('formula-entry');
 const rows=draft.rows;
 if(editSpec.rows&&!rows)setPieceMode(false,null,false);
 raw.value=draft.text;
 if(rows&&canPieceEdit()){
  if(editSpec.rows)showPieceInputs(rows,false);else setPieceMode(true,rows,false);
  const first=$('pieceEditor').querySelector('input');first.focus();first.select()
 }else{
  raw.rows=Math.max(2,Math.min(8,draft.text.split('\n').length));
  raw.focus();raw.setSelectionRange(raw.value.length,raw.value.length);previewFormula()
 }
 modal.scrollTop=0
}
function recentUndoState(){
 const b=$('revertRecall');if(b)b.hidden=!editSpec?.beforeRecall
}
function recallInput(index){
 const r=recentInputs[index];if(!r||!editSpec)return;
 editSpec.beforeRecall??=recentDraft();editSpec.recentPos=index;
 let rows=null;const source=canPieceEdit()&&piecesSource(r.text);
 if(source)try{rows=rawRows(source)}catch{}
 toggleRecents(false,false);loadInputDraft({text:r.text,rows});recentUndoState()
}
function restoreDraft(){
 if(!editSpec?.beforeRecall)return;
 const draft=editSpec.beforeRecall;delete editSpec.beforeRecall;delete editSpec.recentPos;
 loadInputDraft(draft);recentUndoState()
}
function quickRecentButton(){
 return ib('newFromRecent','history',L('从历史输入添加函数','Add from history'),'key-btn outline quick-recent',18)
   .replace('<button ','<button id="quickRecent" '+(recentInputs.length?'':'hidden '))
}
Object.assign(actions,{
 recents:()=>toggleRecents(),recall:i=>recallInput(+i),revertRecall:restoreDraft,
 newFromRecent(){
  if(S.curves.length>=10)return toast('最多同时绘制 10 条函数');
  editFormula('new');toggleRecents(true)
 },
 forget(i){
  const top=$('recentList').scrollTop;
  recentInputs.splice(+i,1);saveRecents();delete editSpec.recentPos;
  renderRecents();$('recentList').scrollTop=top
 },
 clearRecent(){
  $('recentAlert').innerHTML='<div class="recent-confirm"><span>'+L('清空本机的全部输入历史？','Clear all input history here?')+'</span>'+button('keepRecent','',L('取消','Cancel'),'tiny')+button('eraseRecents','',L('清空','Clear'),'tiny')+'</div>'
 },
 keepRecent(){$('recentAlert').innerHTML=''},
 eraseRecents(){recentInputs=[];saveRecents();delete editSpec.recentPos;$('historySearch').value='';renderRecents()}
});
document.addEventListener('keydown',event=>{
 if(!modal.open||!$('recentPanel')||!editSpec)return;
 if(event.isComposing||event.keyCode===229)return;
 if(recentOpen()&&event.target===$('historySearch')&&['ArrowUp','ArrowDown'].includes(event.key)){
  event.preventDefault();event.stopImmediatePropagation();browseHistory(event.key);return
 }
 if(recentOpen()&&(event.key==='Escape'||event.key==='Enter'&&event.target===$('historySearch'))){
  event.preventDefault();event.stopImmediatePropagation();
  if(event.key==='Escape')toggleRecents(false);else ($('recentList').querySelector('.nav-current')||$('recentList').querySelector('.use-recent'))?.click();
  return
 }
 if(event.altKey&&!event.ctrlKey&&!event.metaKey&&['ArrowUp','ArrowDown'].includes(event.key)&&!recentOpen()&&recentInputs.length){
  event.preventDefault();event.stopImmediatePropagation();
  const step=event.key==='ArrowUp'?1:-1;
  let i=editSpec.recentPos??-1;
  do{i+=step}while(i>=0&&i<recentInputs.length&&!recentPreview(recentInputs[i]));
  if(i<0)restoreDraft();else if(i<recentInputs.length)recallInput(i)
 }
},true);
