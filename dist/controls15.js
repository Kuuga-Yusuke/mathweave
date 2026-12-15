'use strict';
// Keep a single, undoable reset for the current exercise. "Home" still changes only the view.
const viewHint=()=>L('仅恢复视角（0），保留参数、作图和推导进度','Reset view only (0). Keep parameters, drawings and steps.');
const homeTool=()=>tool('home','house',L('视角归位','Reset view'),false,viewHint());
function restoreButton(mini=false){
  const label=S.boardOrigin?L('还原载入的画板','Reset loaded board'):S.exam?L('还原本题','Reset question'):S.card!=null?L('还原试绘卡','Reset card'):L('还原本例','Reset example');
  const title=label+L('的初始参数与视图，可撤销',' and its view (undoable)');
  return mini?ib('reload','rotate-ccw',title,'island',19):button('reload','rotate-ccw',L('还原','Reset'),'reset-origin',title,17)
}
function restoreOrigin(){
  stopMotion();closeMenu();
  if(gbEnabled()&&S.boardOrigin){
   const boardOrigin=S.boardOrigin;saveUndo();
   S={...structuredClone(boardOrigin),boardOrigin};render(true);
   toast(L('已还原载入时的画板，可撤销','Restored the board as opened. Undo is available.'));return
  }
  if(gbEnabled()&&gbCaseNode()){
   gbCase18();toast(L('已还原焦点弦实验，可撤销','Focal chord reset. Undo is available.'));return
  }
  const q=currentQuestion();
  const next=q?{...structuredClone(q.setup),exam:q.id}:S.card!=null&&formulaCards[S.card]?formulaCardState(S.card):fromExample(S.mod,S.index);
  saveUndo();S=next;render(true);
  toast(q?L('已还原题设，答题记录已保留','Question reset. Your answers are saved.'):L('已还原初始状态，可撤销','Reset to the original. Undo is available.'))
}
function taylorOrder(){
  const s=L('展开阶数','Taylor order');
  return '<div class="order-row">'+
   '<label for="orderValue">'+K('n')+' '+s+' <small>0 – 10</small></label>'+
   '<div class="order-stepper">'+ib('changeOrder:-1','chevron-down',L('降低一阶','Lower order'))+
   '<input id="orderValue" inputmode="numeric" role="spinbutton" aria-valuemin="0" aria-valuemax="10" aria-valuenow="'+S.n+'" data-num="n" value="'+S.n+'" autocomplete="off">'+
   ib('changeOrder:1','chevron-up',L('提高一阶','Raise order'))+'</div></div>'
}
function updateOrder(){
  const el=$('orderValue');if(!el)return;
  el.setAttribute('aria-valuenow',S.n);
  el.previousElementSibling.disabled=S.n<=0;el.nextElementSibling.disabled=S.n>=10;
  if(document.activeElement!==el)el.value=S.n
}
actions.changeOrder=diff=>{
  if(S.type!=='taylor')return;
  const order=clamp(S.n+(+diff),0,10);
  if(order!==S.n)inputNumber('n',order);
  if($('orderValue'))$('orderValue').value=S.n
};
document.addEventListener('keydown',ev=>{
 if(ev.target.id!=='orderValue'||!['ArrowUp','ArrowDown'].includes(ev.key))return;
 ev.preventDefault();
 const d=ev.key==='ArrowUp'?1:-1;
 const v=ev.target.value.trim();
 if(/^\d+$/.test(v)&&+v<=10&&+v!==S.n)inputNumber('n',+v);
 actions.changeOrder(d);ev.target.select()
});
