'use strict';
// Keep the teacher's original defining points when translating or resizing.
// Only the free mode uses the centre, axis lengths and foci as direct inputs.
function gbShiftGiven(v,dx,dy){
 const args={...v.args};
 for(let i=1;Object.hasOwn(args,'x'+i);i++){
  args['x'+i]+=dx;args['y'+i]+=dy
 }
 if(['directrix','eccLine'].includes(v.form))args.C-=args.A*dx+args.B*dy;
 return args
}
function gbTranslation(n,d,q){
 if(!n.item.form||!Object.hasOwn(n.item.args,'x1'))return false;
 d.given??={form:n.item.form,args:{...n.item.args}};
 const args=gbShiftGiven(d.given,q.x-d.initial.h,q.y-d.initial.k);
 if(Object.values(args).every(x=>finite(x)&&abs(x)<=1e7)){
  n.item.args=args;gbRefresh(n)
 }
 return true
}
function gbCentreDrag(p){
 const options=cache.gb.nodes.filter(n=>n.conic&&!n.model&&!gbLocked(n.item));
 let best=null,score=p.touch?17:10;
 for(const n of options){
  const o=n.conic,origin={x:o.h,y:o.k};
  const d=locDist(origin,p)*G.u-(n.id===S.board.selected?.2:0);
  if(d>score)continue;
  if(n.id!==S.board.selected&&(o.par?!S.board.vertices:o.circ?!n.data.focus:!S.board.centers))continue;
  best={id:n.id,initial:o,key:'center',base:origin,origin};score=d
 }
 if(best)best.targets=gbTargets(best.id);
 return best
}
function gbArgsForShape(snapshot,o){
 const {form,args,basis}=snapshot;
 const prev=gbFromData(gbSolve(basis,form,args)).conic;
 if(!prev||prev.type!==o.type)throw Error(L('原作图条件已改变','The original construction has changed'));
 const close=(a,b)=>abs(a-b)<1e-10*Math.max(1,abs(a),abs(b));
 if(close(o.a,prev.a)&&close(o.b,prev.b)&&close(o.c,prev.c)&&close(o.s,prev.s)){
  if(close(o.h,prev.h)&&close(o.k,prev.k))return {...args};
  if(Object.hasOwn(args,'x1'))return gbShiftGiven(snapshot,o.h-prev.h,o.k-prev.k)
 }
 const map=p=>{
  const t=prev.local(p);return o.toWorld(t.x*o.a/prev.a,t.y*o.b/prev.b)
 };
 const current=gbArgs({conic:o},form);
 if(!current)throw Error(L('这种曲线暂时无法用原条件表示。','The original inputs cannot describe this curve.'));
 if(['diameter','triple','five','focusPoint'].includes(form)){
  for(let i=form==='focusPoint'?3:1;Object.hasOwn(args,'x'+i);i++){
   const p=map(gbPoint(args,i));current['x'+i]=p.x;current['y'+i]=p.y
  }
 }
 return current
}
function gbFromConstruction(original,o){
 const args=gbArgsForShape(original,o);
 if(Object.values(args).some(v=>!finite(v)||abs(v)>1e7))throw Error(L('作图条件超出可调范围','The construction would exceed the input range'));
 return gbPack(original.basis,original.form,args)
}
function gbFreeButton(n){
 if(!n?.conic||gbLocked(n.item))return '';
 const canFree=n.item.form||n.model,canRestore=n.item.construction||n.item.family;
 if(!canFree&&!canRestore)return '';
 const title=n.item.construction?gbFormLabel(n.item.construction.form):n.item.family?L('恢复原式','Restore source'):L('按原参数','Construction');
 return '<div class="gb-mode">'+
  button('gbAdjustMode:given','',title,canFree?'on':'')+
  button('gbAdjustMode:free','adjust',L('自由调整','Free adjust'),canFree?'':'on',L('拖动中心、顶点、焦点或半径','Drag centre, vertices, focus or radius'),14)+'</div>'
}
function gbAdjustMode(mode){
 const n=gbCurrent();if(!n?.conic||gbLocked(n.item))return;
 const v=n.item;
 if(mode==='given'&&!v.form&&!n.model&&v.family&&!v.construction)return gbSwitchForm('source');
 let data;
 try{
  if(mode==='given'&&v.construction)data=gbFromConstruction(v.construction,n.conic);
  else if(mode==='free'&&(v.form||n.model)){
   data=gbStandard(n.conic);
   if(v.form)data.construction={basis:v.basis,form:v.form,args:{...v.args}}
  }else return gbSelect(n.id,'shift');
  saveUndo();gbReplace(n,data,true);S.tool='shift';render();extra.gbPicked=n.id
 }catch(e){toast(e.message)}
}
function gbReflectButtons(n){
 if(!n?.conic?.par||gbLocked(n.item))return '';
 return '<div class="gb-reflect">'+button('gbReflect:opening','',L('镜像开口','Reverse'),'',L('固定顶点，将开口反向','Reverse the opening about the vertex'))+
   button('gbReflect:x','',L('关于 x 轴','Across x'))+button('gbReflect:y','',L('关于 y 轴','Across y'))+'</div>'
}
function gbReflect(axis){
 const n=gbCurrent(),o=n?.conic;
 if(!o?.par||gbLocked(n.item))return;
 const data=gbStandard(o),t=data.angle;
 if(axis==='x'){data.k=-data.k;data.angle=-t}
 else if(axis==='y'){data.h=-data.h;data.angle=180-t}
 else data.angle=t+180;
 data.angle=gbMod(data.angle+180,360)-180;
 try{
  const next=n.item.form?gbFromConstruction(n.item,gbFromData(data).conic):data;
  saveUndo();gbReplace(n,next,true);S.tool='shift';render();extra.gbPicked=n.id;
  gbBringIntoView(gbCurrent())
 }catch(e){toast(e.message)}
}
function gbValidateConstruction(item,bad){
 const s=item.construction;
 if(!s)return;
 if(item.form||!['ellipse','circle','parabola','hyperbola'].includes(item.kind)||
   !gbForms(s.basis).includes(s.form)||!s.args||typeof s.args!=='object'||Array.isArray(s.args))bad();
 const keys=gbFormDefs[s.form][2];
 if(Object.keys(s.args).length!==keys.length||keys.some(k=>!finite(s.args[k])||abs(s.args[k])>1e7))bad();
 if(gbSolve(s.basis,s.form,s.args).kind!==item.kind)bad()
}
Object.assign(actions,{gbAdjustMode,gbReflect});
