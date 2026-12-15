'use strict';
// The row and the inspector edit the same object. Never compile a draft
// into the live scene until it represents a complete equation.
function gbMayEdit(n){
 return !!n&&!n.join&&!n.fixed&&!n.item.binding&&!n.item.pins&&!gbLocked(n.item)&&!gbCaseLine(n)
}
function gbEntryText(n){
 if(n.model){
  const raw=n.model.changed()?safeFormula(n.model.ast,'xy'+params):n.data.raw;
  return raw?raw+'='+String(n.data.level):''
 }
 if(!n.tree)return '';
 const part=t=>gbPlain(t,0,13).replaceAll('−','-').replaceAll('·','*');
 if(n.line)return n.line.vertical?'x = '+part(n.line.c):'y = '+part(sumTerm(n.line.k?mulTerm(n.line.k,'x'):0,n.line.c));
 return isOp(n.tree,'-')?part(n.tree[1])+' = '+part(n.tree[2]):part(n.tree)+' = 0'
}
function gbInline(id,location){
 const n=gbNode(+id);if(!gbMayEdit(n))return;
 const row=location==='row',src=gbEntryText(n);
 gbSelect(n.id);
 const box=row?document.querySelector('.gb-item[data-gb-row="'+n.id+'"]'):$('gbLive');
 if(!box)return;
 const label=L('直接修改方程','Edit equation in place');
 const editor=document.createElement('div');
 editor.className='gb-inline';
 editor.innerHTML='<div class="gb-inline-line"><input id="gbEquationInput" type="text" aria-label="'+label+'" spellcheck="false" autocomplete="off" autocapitalize="none">'+
  ib('gbInlineApply','check',L('应用方程 · Enter','Apply equation · Enter'),'blue',17)+
  ib('gbInlineCancel','x',L('放弃修改 · Esc','Cancel · Esc'),'',15)+'</div>'+
  '<div class="gb-inline-result" role="status" aria-live="polite"></div>';
 box.classList.add('editing');
 if(!row){box.removeAttribute('data-act');box.removeAttribute('role');box.removeAttribute('tabindex')}
 box.append(editor);
 const input=$('gbEquationInput');
 input.value=src;input.dataset.target=n.id;input.dataset.original=src;
 input.oninput=gbInlinePreview;
 input.onkeydown=e=>{
  if(e.isComposing||e.keyCode===229)return;
  if(e.key==='Enter'||e.key==='Escape'){
   e.preventDefault();e.stopPropagation();
   if(e.key==='Enter')gbInlineApply();else gbInlineCancel()
  }
 };
 input.focus({preventScroll:true});input.select();gbInlinePreview()
}
function gbInlinePreview(){
 const input=$('gbEquationInput');if(!input)return;
 const n=gbNode(+input.dataset.target);
 const preview=input.closest('.gb-inline').querySelector('.gb-inline-result');
 const submit=input.parentElement.querySelector('[data-act="gbInlineApply"]');
 const src=input.value.trim();
 try{
  if(!gbMayEdit(n))throw Error(L('当前对象不可编辑','This object cannot be edited'));
  const {entries}=gbFormulaPreview(src,n.item),data=entries[0].v;
  preview.innerHTML=src===input.dataset.original?'':entries[0].html;
  preview.classList.remove('danger');input.removeAttribute('aria-invalid');
  submit.disabled=false;return {n,src,data}
 }catch(e){
  preview.textContent=e.message;preview.classList.add('danger');
  input.setAttribute('aria-invalid','true');submit.disabled=true
 }
}
function gbInlineCancel(){
 const n=gbCurrent();paintPanel();redraw();if(n)extra.gbPicked=n.id
}
function gbInlineApply(){
 const input=$('gbEquationInput'),r=gbInlinePreview();
 if(!r){input?.focus();return}
 const {n,src,data}=r;
 if(src===input.dataset.original)return gbInlineCancel();
 const wasRow=input.closest('.gb-item');
 saveUndo();rememberInput(src,S.mod);gbReplace(n,data);
 S.tool=data.kind==='line'?'line':'shift';render();extra.gbPicked=n.id;
 if(gbVisible(gbCurrent().item))gbBringIntoView(gbCurrent());
 if(!wasRow)revealPanel('gbLive')
}
function gbLiveAttributes(n){
 if(!gbMayEdit(n))return '';
 const title=L('点击直接修改方程','Click to edit equation');
 return ' role="button" tabindex="0" data-act="gbInline:'+n.id+':panel" title="'+title+'" aria-label="'+title+'"'
}
document.addEventListener('keydown',e=>{
 if(e.target.id==='gbLive'&&e.target.dataset.act&&(e.key==='Enter'||e.key===' ')){
  e.preventDefault();e.target.click()
 }
});
Object.assign(actions,{gbInline,gbInlineCancel,gbInlineApply});
