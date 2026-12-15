'use strict';
// One physical dot may stand for an intersection, a centre and a given
// point. Only an independent coordinate can drive a construction.
function gbEditOptions(q){
 if(!q||S.board.lesson)return [];
 const records=q.keys.map(k=>cache.gb.records.get(k)).filter(Boolean);
 const entries=records.filter(({owner:n,kind})=>n&&!gbLocked(n.item)&&(
  kind==='fixed'||kind==='given'||kind==='anchor'&&n.item.ends||
  n.conic&&['center','vertex','focus'].includes(kind)
 ));
 const rank=r=>(r.owner.id===S.board.selected?10:0)+({fixed:5,given:4,anchor:3,focus:2}[r.kind]||1);
 return entries.filter(r=>r.kind==='given'||!entries.some(t=>t.kind==='given'&&r.owner===t.owner))
  .sort((a,b)=>rank(b)-rank(a))
}
function gbEditRecord(key){
 const rec=cache.gb?.records.get(key);
 if(rec)return gbEditOptions(rec.q).find(t=>t.key===key)||gbEditOptions(rec.q)[0];
 const n=gbNode(+/^p_(\d+)_fixed$/.exec(key)?.[1]);
 if(n?.fixed&&!gbLocked(n.item))return {kind:'fixed',owner:n,key,q:{...n.fixed,pointName:gbFixedName(n)},role:L('定点','Point')}
}
function gbEditSpec(r){
 const {owner:n,q,key,kind}=r,o=n.conic;
 let axis,hint;
 if(kind==='fixed')hint=L('经过此点绘制的直线会跟随移动。','Lines pinned to this point will follow it.');
 if(kind==='anchor')hint=L('保持另一端不动，重新确定直线。','The other point stays fixed.');
 if(kind==='given'){
  axis=gbGivenAxis(n,'gbGiven'+key.at(-1));
  hint=L('其余作图条件保持不变，按新坐标重新求解。','The other construction inputs stay fixed. The curve is recalculated.')
 }
 if(kind==='center'||kind==='vertex'&&o.par)hint=L('平移整条曲线，保持形状和方向。','Translate the curve while keeping its shape and direction.');
 if(kind==='focus'||kind==='vertex'&&!o.par){
  axis=[q.x-o.h,q.y-o.k];
  hint=kind==='focus'?
   o.par?L('固定顶点和开口方向，改变焦距参数。','Hold the vertex and opening direction fixed.'):
   L('保持中心和离心率不变，另一焦点关于中心对称。','The centre and eccentricity stay fixed. The other focus moves symmetrically.'):
   o.circ?L('圆心保持不动，改变半径。','Change the radius while keeping the centre fixed.'):
   n.item.form==='eccAxes'?L('保持中心和离心率，等比缩放两个半轴。','Keep the centre and eccentricity fixed. Both axes scale together.'):
   L('改变对应半轴，保持中心和另一半轴不变。','Change one radius while keeping the centre and the other radius fixed.')
 }
 if(n.model)hint+=' '+L('应用后改用标准式，可从表达式菜单切回原式。','This uses standard form. The original equation stays in the form menu.');
 if(axis)hint+=' '+L('灰色坐标由轴的方向确定。','The axis determines the grey coordinate.');
 const editX=!axis||abs(axis[0])>=abs(axis[1]);
 return {axis,editX,hint}
}
function gbPreparePointMove(r,p){
 const {owner:n,kind,key,q}=r,{item:v,conic:o}=n;
 if(gbLocked(v))throw Error(L('请先解锁图形','Unlock this object first'));
 if(kind==='fixed')return {apply:gbFixedChanges(n,p),fixed:p};
 const index=+key.at(-1);
 if(kind==='anchor'){
  const ends=v.ends.map((a,i)=>index===i?p:a);
  const data=gbCheckData(gbLineData(planeLine(...ends),ends));
  if(v.form==='through')Object.assign(data,gbPack('line','through',gbArgs(gbFromData(data),'through')));
  if(!v.form)gbSetPins(data,ends.map((a,i)=>index===i?gbPinAt(a):v.pins?.[i]??gbPinAt(a)));
  return {data}
 }
 if(kind==='given'){
  const args={...v.args,['x'+index]:p.x,['y'+index]:p.y};
  return {data:gbPack(v.basis,v.form,args)}
 }
 const data=gbStandard(o);
 const moving=kind==='center'||kind==='vertex'&&o.par;
 if(moving){
  data.h=p.x;data.k=p.y;
  // Translate the actual given points and directrix as well. Rebuilding
  // them from a canonical sample would silently replace the teacher's data.
  if(v.form&&Object.hasOwn(v.args,'x1')){
   const args={...v.args},dx=p.x-o.h,dy=p.y-o.k;
   for(let i=1;Object.hasOwn(args,'x'+i);i++){
    args['x'+i]+=dx;args['y'+i]+=dy
   }
   if(v.form==='directrix'||v.form==='eccLine')args.C-=args.A*dx+args.B*dy;
   if(Object.values(args).some(t=>abs(t)>1e7))throw Error(L('坐标超出范围','Coordinates out of range'));
   return {data:gbPack(v.basis,v.form,args)}
  }
 }else{
  const size=gbFocusSize(o,q,p);
  if(!size)throw Error(L('请把点放在中心同侧，半轴长度至少为 0.01。','Stay on the same side of the centre and keep each radius at least 0.01.'));
  if(kind==='focus'||v.form==='eccAxes')Object.assign(data,size);
  else if(o.circ)data.a=data.b=locDist(p,{x:o.h,y:o.k});
  else data[index<2?'a':'b']=locDist(p,{x:o.h,y:o.k})
 }
 gbCheckData(data);
 if(v.form){
  const args=gbArgs(gbFromData(data),v.form);
  if(!args||Object.values(args).some(t=>!finite(t)||abs(t)>1e7))throw Error(L('当前作图条件不成立，请先切换到标准式。','Switch to standard form before changing this point.'));
  return {data:gbPack(v.basis,v.form,args)}
 }
 return {data}
}
function gbPreviewPointEdit(){
 const root=modal.querySelector('.gb-coord-dialog');if(!root)return;
 const r=gbEditRecord(root.dataset.key);if(!r)return;
 const button=modal.querySelector('[data-act="gbApplyPoint"]'),box=$('gbCoordPreview');
 button.disabled=true;
 try{
  const {axis,editX}=gbEditSpec(r),q=r.q;
  const inputs=$$('[data-gb-value]',root);
  if(axis){
   const i=editX?0:1,val=parseValue(inputs[i].value);
   const x=editX?q.x:q.y,y=editX?q.y:q.x;
   const other=y+(val-x)*axis[1-i]/axis[i];
   inputs[1-i].value=String(+other.toPrecision(14))
  }
  const args=gbReadArgs();
  if(!args)throw Error(L('请填写有效坐标，绝对值不超过一千万。','Enter coordinates with absolute values up to ten million.'));
  const p={x:args.x1,y:args.y1};
  if(axis){
   if(editX)p.y=q.y+(p.x-q.x)*axis[1]/axis[0];
   else p.x=q.x+(p.y-q.y)*axis[0]/axis[1]
  }
  const move=gbPreparePointMove(r,p);
  let html='<b data-no-i18n>'+esc(q.pointName||r.role)+'</b>　'+pointReading(p,6);
  if(move.data){
   const {line,conic}=gbFromData(move.data);
   html+=formula(line?gbLineTex(line):conic.tex)
  }
  box.innerHTML=html;button.disabled=false;
  return {r,move,p}
 }catch(e){box.innerHTML='<span class="danger">'+esc(e.message||L('请检查坐标','Check the coordinates'))+'</span>'}
}
function gbSetPoint(key,draft){
 const r=gbEditRecord(key);if(!r)return;
 const {q,owner:n}=r,{hint,axis,editX}=gbEditSpec(r);
 const choices=q.keys?gbEditOptions(q):[];
 const label=t=>gbName(t.owner)+' · '+t.role;
 const select=choices.length>1?'<label class="field">'+L('要调整的点','Edit point')+'<select id="gbEditTarget">'+
  choices.map(t=>'<option value="'+t.key+'" '+(t.key===r.key?'selected':'')+'>'+esc(label(t))+'</option>').join('')+'</select></label>':
  '<strong>'+esc(label(r))+'</strong>';
 const html=`<div class="gb-coord-dialog" data-key="${r.key}">${select}
 ${gbQuickFields('point',q.pointName||L('坐标','Point'),{x1:q.x,y1:q.y})}
 <p class="small">${esc(hint)}</p>
 <div class="gb-point-preview" id="gbCoordPreview" aria-live="polite"></div></div>
 <div class="dialog-foot">${button('close','','取消','outline')+button('gbApplyPoint','check',L('应用坐标','Apply'),'primary')}</div>`;
 showDialog(L('设置点坐标','Set coordinates'),html,false,()=>gbSetPoint(r.key,$$('[data-gb-value]',modal).map(el=>el.value)));
 if($('gbEditTarget'))$('gbEditTarget').onchange=e=>gbSetPoint(e.target.value);
 const inputs=$$('[data-gb-value]',modal);
 inputs.forEach((el,i)=>{
  el.oninput=gbPreviewPointEdit;el.onpaste=gbPastePoint;el.onfocus=()=>el.select();
  el.value=draft?.[i]??String(i?q.y:q.x);
  if(axis&&i===(editX?1:0))el.readOnly=true
 });
 gbPreviewPointEdit();if(!mobile())inputs[editX?0:1].focus()
}
function gbApplyPoint(){
 const result=gbPreviewPointEdit();if(!result)return;
 const {move,r,p}=result,n=r.owner;
 if(locDist(p,r.q)<1e-12){modal.close();return}
 saveUndo();
 if(move.apply){move.apply();S.board.selected=n.id;S.tool='pan'}
 else{gbReplace(n,move.data,true);S.tool=n.line?'line':'shift'}
 modal.close();render();extra.gbPicked=n.id;
 if(gbVisible(gbCurrent().item))gbBringIntoView(gbCurrent())
}
function gbDoubleClick(p){
 if(modal.open||extra.gbNamePick||extra.gbPlotPoint||['draw','tangent','measure'].includes(S.tool))return false;
 const q=gbPointAt(p);if(!q)return false;
 const r=gbEditOptions(q)[0];
 closeMotionTag();clearFloat();
 if(r)gbSetPoint(r.key);else gbEditName(q.key);
 return true
}
Object.assign(actions,{gbSetPoint:key=>gbSetPoint(key),gbApplyPoint});
