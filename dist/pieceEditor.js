'use strict';
const canPieceEdit=()=>S.type==='plot'||S.mod==='calc';
const pieceTemplate=[['-x','x<0'],['x^2+1','x>=0']];
const pieceSign=['<','≤','=','≥','>'];
function pieceHeader(){
 if(!canPieceEdit())return '';
 return '<div class="piece-switch" id="pieceSwitch">'+button('pieces:off','sigma',L('公式输入','Formula'),'active')+button('pieces:on','braces',L('分段函数','Piecewise'))+'</div><div id="pieceEditor" hidden></div>'
}
function readPieceInputs(){
 return $$('.piece-row',$('pieceEditor')).map(row=>[...row.querySelectorAll('input')].map(el=>el.value))
}
function syncPieceEntry(){
 if(!editSpec?.rows)return;
 const fields=readPieceInputs();
 $('formula-entry').value=fields.map(([v,c])=>v.trim()+', '+c.trim()).join('\n');
 previewFormula()
}
function showPieceInputs(rows,focus=0){
 const root=$('pieceEditor');
 const name=L('表达式','Expression'),cond=L('条件','Condition');
 root.innerHTML='<div class="piece-labels"><span></span><b>'+name+'</b><b>'+cond+'</b></div>'+
 rows.map(([a,b],i)=>'<div class="piece-row"><span>'+(i+1)+'</span>'+
  '<input value="'+esc(a)+'" spellcheck="false" placeholder="x²" aria-label="'+name+' '+(i+1)+'">'+
  '<input value="'+esc(b)+'" spellcheck="false" placeholder="0 ≤ x < 2" aria-label="'+cond+' '+(i+1)+'">'+
  (rows.length>1?ib('pieceRemove:'+i,'x',L('删除第 '+(i+1)+' 段','Remove branch '+(i+1)),'',16):'')+'</div>').join('')+
  '<div class="between piece-bottom">'+(rows.length<12?button('pieceAppend','plus',L('加一段','Add row'),'light','',15):'<span></span>')+
  '<div class="piece-signs">'+pieceSign.map((v,i)=>button('pieceSign:'+i,'',v,'tiny')).join('')+'</div></div>'+
  '<p class="small">'+L('按行从上往下判断，先满足的生效。最后可填“其他”，未覆盖的区间留空。','The first matching row wins. Use “otherwise” in the last row for a fallback. Gaps are undefined.')+'</p>';
 root.oninput=syncPieceEntry;
 const inputs=$$('input',root);
 for(const el of inputs)el.onfocus=()=>{editSpec.focus=el};
 if(focus!==false){const el=inputs[focus*2];el?.focus();el?.select()}
 else editSpec.focus=inputs[0];
 syncPieceEntry()
}
function setPieceMode(on,initialRows=null,focus=true){
 if(!$('pieceEditor')||editSpec.rows===on)return;
 const raw=$('formula-entry'),editor=$('pieceEditor');
 let rows=initialRows;
 if(on&&!rows){
  const src=piecesSource(raw.value);
  if(src){
    try{rows=rawRows(src)}catch(e){toast(e.message);return}
  }else if(raw.value.trim()){
    try{
     const m=parseMath(raw.value);
     if(isOp(m,'if')&&Array.isArray(m[1])&&relationOps.has(m[1][0]))rows=[[toTex(m[2]),toTex(m[1])],[toTex(m[3]),'otherwise']]
    }catch{}
    rows??=[[raw.value.trim().replace(/^(?:f\(x\)|y)\s*=\s*/,''),'x<0'],['x^2+1','x>=0']]
  }else rows=pieceTemplate
 }
 raw.hidden=on;editor.hidden=!on;editSpec.rows=on;editSpec.focus=null;
 $$('#pieceSwitch button').forEach((b,i)=>{b.classList.toggle('active',!!i===on);b.setAttribute('aria-pressed',String(!!i===on))});
 $('formulaHelp').hidden=on;
 const tpl=modal.querySelector('[data-act="keys:3"]');if(tpl)tpl.hidden=on;
 if(on){
  if(tpl?.classList.contains('active'))renderKeys(0);
  showPieceInputs(rows,focus?0:false)
 }else{
  raw.rows=Math.min(9,Math.max(2,raw.value.split('\n').length));
  if(focus)raw.focus();previewFormula()
 }
}
function formulaField(){
 return editSpec?.rows?(editSpec.focus||$('pieceEditor').querySelector('input')):$('formula-entry')
}
Object.assign(actions,{
  pieces:state=>setPieceMode(state==='on'),
  pieceNew(){if(S.curves.length>=10)return toast('最多同时绘制 10 条函数');editFormula('new');setPieceMode(true)},
  pieceAppend(){
   const rows=readPieceInputs();if(rows.length>=12)return;
   const j=rows.length-(otherwiseRow(rows.at(-1)[1])?1:0);
   rows.splice(j,0,['','']);showPieceInputs(rows,j)
  },
  pieceRemove(i){const rows=readPieceInputs();if(rows.length===1)return;rows.splice(+i,1);showPieceInputs(rows,Math.min(+i,rows.length-1))},
  pieceSign(i){
   const field=formulaField();
   if(!field.closest('.piece-row'))return;
   const cond=field.closest('.piece-row').querySelectorAll('input')[1];
   if(cond!==field){cond.focus();cond.setSelectionRange(cond.value.length,cond.value.length)}
   insertText(pieceSign[+i])
  }
});
