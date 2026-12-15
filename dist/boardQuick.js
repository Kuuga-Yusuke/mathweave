'use strict';
function gbFieldTitle(kind,form,key){
 const par=kind==='parabola',hyp=kind==='hyperbola',circ=kind==='circle';
 if(/^[xy]\d$/.test(key)){
  const idx=+key[1]-1;
  const name=({foci:['F₁','F₂'],focusPoint:['F₁','F₂','P'],vertexFocus:['V','F'],directrix:['F'],normal:['P'],pointSlope:['P']})[form]?.[idx]||gbKey(idx);
  return [key[0]+'_'+key[1],name+' · '+key[0]]
 }
 const labels={
  a:circ?['R',L('半径','Radius')]:par?['p',L('顶点到焦点','Vertex to focus')]:['a',hyp?L('实半轴','Transverse axis / 2'):L('第一半轴','First radius')],
  b:['b',hyp?L('虚半轴','Conjugate axis / 2'):L('第二半轴','Second radius')],
  h:['h',par?L('顶点 x','Vertex x'):L('中心 x','Centre x')],k:['k',par?L('顶点 y','Vertex y'):L('中心 y','Centre y')],
  angle:['θ',form==='normal'?L('倾角 °','Inclination °'):L('旋转角 °','Rotation °')],
  c:['c',form==='vertical'?L('横坐标','x-coordinate'):L('纵截距','y-intercept')],
  m:['m',L('斜率','Slope')],u:['u',L('横截距','x-intercept')],v:['v',L('纵截距','y-intercept')],
  length:['L',hyp?L('距离之差的绝对值','Absolute difference'):L('距离之和','Sum of distances')]
 };
 return labels[key]||[key,form==='directrix'?L('准线系数','Directrix coefficient'):L('系数','Coefficient')]
}
const gbInputKinds=['line','circle','ellipse','hyperbola','parabola'];
function gbMethodHint(kind,form){
 if(form==='axes'||form==='vertex')return L('u、v 是从中心或顶点出发的局部坐标。正角度逆时针旋转。','u and v start at the centre or vertex. Positive angles turn anticlockwise.');
 if(form==='five')return L('五点共同决定曲线类型。预览会显示实际识别结果。','All five points determine the type shown in the preview.');
 if(form==='triple')return L('输入三个不共线的点。圆心是两条边的垂直平分线的交点。','Use three noncollinear points. Two perpendicular bisectors meet at the centre.');
 if(form==='directrix')return L('准线为 Ax + By + C = 0。抛物线上每一点到焦点、准线的距离相等。','The directrix is Ax + By + C = 0. Points on the parabola are equidistant from it and the focus.');
 if(form==='through')return L('竖直线也可以用两点确定。画好后可直接拖动两点。','Two points also define a vertical line. Drag either point on the graph.');
 if(form==='foci'||form==='focusPoint')return kind==='ellipse'?L('距离和大于两焦点间的距离。','The sum exceeds the focal separation.'):L('距离差的绝对值介于 0 与两焦点间距之间。','The absolute difference lies between zero and the focal separation.');
 return L('支持分数、根号和 π，例如 √2 或 3/2。','Fractions, square roots and π are accepted. Try √2 or 3/2.')
}
function gbQuick(kind='circle',form,init){
 if(!gbInputKinds.includes(kind))kind='circle';
 const methods=gbForms(kind);
 if(!methods.includes(form))form=methods[0];
 const args=init||gbMethodArgs(null,kind,form)||{u:3,v:2};
 const fields=gbFormDefs[form][2].map(k=>{
  const [sym,help]=gbFieldTitle(kind,form,k);
  return `<label class="field"><span>${K(sym)} <small>${help}</small></span><input data-gb-value="${k}" autocomplete="off" spellcheck="false" value="${esc(String(+args[k].toPrecision(13)))}"></label>`
 }).join('');
 const tabs=gbInputKinds.map(k=>button('gbQuick:'+k,'',gbKindLabel(k),k===kind?'active':'')).join('');
 const switches=methods.map(f=>button('gbQuick:'+kind+':'+f,'',gbFormLabel(f),f===form?'active':'')).join('');
 const title=L('按参数作图','Draw from parameters');
 const body=`<div class="gb-quick" data-kind="${kind}" data-method="${form}">
  <div class="gb-kinds">${tabs}</div><div class="gb-methods">${switches}</div>
  <div class="gb-spec">${formula(gbPattern(kind,form))}<p class="small">${gbMethodHint(kind,form)}</p></div>
  <div class="gb-fields ${['general','lineABC','circleDEF'].includes(form)?'coeff':''}">${fields}</div>
  <div id="gbQuickPreview" aria-live="polite"></div></div>
  <div class="dialog-foot">${button('close','','取消','outline')+button('gbAddNow','plus',L('添加到画板','Add to board'),'primary')}</div>`;
 showDialog(title,body,false,()=>{
  const values=$$('[data-gb-value]',modal).map(el=>el.value);
  gbQuick(kind,form,args);
  $$('[data-gb-value]',modal).forEach((el,i)=>el.value=values[i]);gbPreviewQuick()
 });
 for(const input of $$('[data-gb-value]',modal)){input.oninput=gbPreviewQuick;input.onfocus=()=>input.select()}
 gbPreviewQuick()
}
function gbReadArgs(){
 const args={};
 for(const el of $$('[data-gb-value]',modal)){
  let val;
  try{val=parseValue(el.value)}catch{return null}
  if(!finite(val)||abs(val)>1e7)return null;
  args[el.dataset.gbValue]=val
 }
 return args
}
function gbPreviewQuick(){
 const el=$('gbQuickPreview'),button=modal.querySelector('[data-act="gbAddNow"]');
 if(!el||!button)return;
 button.disabled=true;
 const {kind,method}=modal.querySelector('.gb-quick').dataset;
 try{
  const args=gbReadArgs();if(!args)throw Error(L('请填写有效数值，绝对值不超过一千万','Enter numbers with absolute value up to ten million'));
  const data=gbPack(kind,method,args),{conic:o,line:l}=gbFromData(data);
  const detail=o?(o.par?L('顶点 ','Vertex '):L('中心 ','Centre '))+coordText(o.h,o.k,4)+(o.circ?'　R = '+pretty(o.a,5):''):l.vertical?L('斜率不存在','Undefined slope'):'m = '+pretty(l.k,5);
  el.innerHTML='<div class="between"><strong>'+gbKindLabel(data.kind)+'</strong><span class="small">'+detail+'</span></div>'+formula(l?gbLineTex(l):o.tex);
  button.disabled=false;return data
 }catch(e){el.innerHTML='<span class="danger">'+esc(e.message)+'</span>'}
}
function gbAddNow(){
 const data=gbPreviewQuick();if(!data)return;
 if(S.board.items.length>=48)return toast(L('画板已满','The board is full'));
 saveUndo();gbInsert(data);modal.close();render(true);gbBringIntoView(gbCurrent())
}
function gbBringIntoView(n,always=false){
 if(!n||!G)return;
 const o=n.conic;
 const p=n.line?gbLineFrame(n.line,S.view).p:o?{x:o.h,y:o.k}:n.single;
 if(!p)return;
 const r=o?o.closed?Math.max(o.a,o.b):o.a*1.5:0;
 if(always||G.x(p.x)-r*G.u<10||G.x(p.x)+r*G.u>W-10||G.y(p.y)-r*G.u<78||G.y(p.y)+r*G.u>H-22){
  S.view.x=p.x;S.view.y=p.y;
  if(r>0)S.view.z=clamp(Math.min(S.view.z,S.view.z*Math.max(48,Math.min(W-72,H-160))/(2*r*G.u)),.003,4000);
  requestDraw();persist()
 }
}
function gbEditor(id){
 const n=gbNode(+id);if(n&&gbLocked(n.item))return toast(L('请先解锁图形','Unlock the object first'));
 editFormula('new');editSpec.gbId=n?.id;modal.reloadLanguage=()=>gbEditor(id);
 const el=$('formula-entry');
 modal.querySelector('.dialog-head h2').textContent=n?L('编辑方程','Edit equation'):L('智能识别方程','Recognise equations');
 if(n){
  const eq=n.model?(n.model.changed()?safeFormula(n.model.ast,'xy'+params):n.data.raw):safeFormula(n.tree,'xy');
  el.value=eq?(eq+'='+(n.model?n.data.level:0)):'';
  modal.querySelector('[data-act="commit"] span').textContent=L('应用','Apply')
 }
 $('formulaHelp').insertAdjacentHTML('beforeend','<div class="gb-examples">'+[
  ['x²+y²+2ax−4ay−10a=0',L('含参圆','Circle family')],['(x-1)^2/9+y^2/4=1',L('椭圆','Ellipse')],['y-1=2(x-3)',L('点斜式','Point–slope')],['(x^2+y^2-1)^3=x^2*y^3',L('隐式曲线','Implicit')]
 ].map(([raw,label])=>`<button class="tiny" data-gb-sample="${esc(raw)}">${label}</button>`).join('')+'</div>');
 for(const sample of $$('[data-gb-sample]',modal))sample.onclick=()=>{el.value=sample.dataset.gbSample;previewFormula();el.focus()};
 if(!n){
  const solo=button('gbSolo','',L('单独绘制','Draw alone'),'outline',L('只绘制本次输入，可撤销恢复之前的画板','Replace the board with this input. Undo restores the previous board.'));
  modal.querySelector('[data-act="commit"]').insertAdjacentHTML('beforebegin',solo);
  modal.querySelector('[data-act="gbSolo"]').disabled=true
 }
 el.rows=3;el.select();previewFormula()
}
function gbAddDefault(kind){
 const board=S.board,base=gbDefault(kind);
 if(board.items.length>=48)return toast(L('当前画板已有 48 个对象','This board already contains 48 objects'));
 const count=compiled.gb.filter(n=>gbEffective(n)===kind).length;
 if(kind==='line'){
  base.m=count%2?-.5:.5;base.c=S.view.y-base.m*S.view.x+(count%5)*.4
 }else{
  base.h=S.view.x+(count%5)*.85;base.k=S.view.y-(count%3)*.4
 }
 saveUndo();gbInsert(base);render(true);gbBringIntoView(gbCurrent())
}
Object.assign(actions,{gbSolo(){
 if(!previewFormula()||editSpec?.gbId)return;
 const raw=$('formula-entry').value.trim();rememberInput(raw,S.mod);gbFinish(raw,true)
},gbQuick:(k,f)=>gbQuick(k,f),gbAddNow,gbEditor,gbBound(value){
 const n=gbCurrent();if(!n?.symbolic||gbLocked(n.item))return;
 inputNumber(n.prefix+'p.'+n.symbolic.name,+value);gbRefresh(n);gbBringIntoView(n)
}})
