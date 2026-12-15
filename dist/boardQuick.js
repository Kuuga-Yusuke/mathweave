'use strict';
function gbFieldTitle(kind,form,key){
 const par=kind==='parabola',hyp=kind==='hyperbola',circ=kind==='circle';
 if(/^[xy]\d$/.test(key)){
  const idx=+key[1]-1;
  const name=({foci:['F₁','F₂'],eccFoci:['F₁','F₂'],eccLine:['F'],focusPoint:['F₁','F₂','P'],vertexFocus:['V','F'],directrix:['F'],normal:['P'],pointSlope:['P']})[form]?.[idx]||gbKey(idx);
  return [key[0]+'_'+key[1],name+' · '+key[0]]
 }
 const labels={
  e:['e',L('离心率','Eccentricity')],
  a:form==='eccAxes'?['a',hyp?L('实半轴','Semi-transverse axis'):L('长半轴','Semi-major axis')]:circ?['R',L('半径','Radius')]:par?['p',L('顶点到焦点','Vertex to focus')]:['a',hyp?L('实半轴','Transverse axis / 2'):L('第一半轴','First radius')],
  b:['b',hyp?L('虚半轴','Conjugate axis / 2'):L('第二半轴','Second radius')],
  h:['h',par?L('顶点 x','Vertex x'):L('中心 x','Centre x')],k:['k',par?L('顶点 y','Vertex y'):L('中心 y','Centre y')],
  angle:['θ',form==='normal'?L('倾角 °','Inclination °'):L('旋转角 °','Rotation °')],
  c:['c',form==='horizontal'?L('纵坐标','y-coordinate'):form==='vertical'?L('横坐标','x-coordinate'):L('纵截距','y-intercept')],
  m:['m',L('斜率','Slope')],u:['u',L('横截距','x-intercept')],v:['v',L('纵截距','y-intercept')],
  length:['L',hyp?L('距离之差的绝对值','Absolute difference'):L('距离之和','Sum of distances')]
 };
 return labels[key]||[key,form==='directrix'||form==='eccLine'?L('准线系数','Directrix coefficient'):L('系数','Coefficient')]
}
const gbInputKinds=['line','circle','ellipse','hyperbola','parabola'];
function gbMethodHint(kind,form){
 if(form==='eccLine')return L('固定焦点 F 和准线 ℓ，调节 e。0 < e < 1 为椭圆，e = 1 为抛物线，e > 1 为双曲线。','Fix F and the directrix. Use 0 < e < 1 for an ellipse, e = 1 for a parabola, or e > 1 for a hyperbola.');
 if(form==='eccAxes'||form==='eccFoci')return (kind==='hyperbola'?L('双曲线要求 e > 1。','Use e > 1. '):L('椭圆要求 0 < e < 1。','Use 0 < e < 1. '))+L('c 是两焦点间距离的一半。','c is half the distance between the foci.');
 if(form==='axes')return L('选择第一半轴 a 的方向。椭圆中较长的半轴决定焦点所在的轴。','Choose the direction of a. For ellipses, the longer radius determines the focal axis.');
 if(form==='vertex')return L('u、v 是从中心或顶点出发的局部坐标。正角度逆时针旋转。','u and v start at the centre or vertex. Positive angles turn anticlockwise.');
 if(form==='five')return L('五点共同决定曲线类型。预览会显示实际识别结果。','All five points determine the type shown in the preview.');
 if(form==='triple')return L('输入三个不共线的点。圆心是两条边的垂直平分线的交点。','Use three noncollinear points. Two perpendicular bisectors meet at the centre.');
 if(form==='directrix')return L('准线为 Ax + By + C = 0。抛物线上每一点到焦点、准线的距离相等。','The directrix is Ax + By + C = 0. Points on the parabola are equidistant from it and the focus.');
 if(form==='horizontal')return L('输入纵坐标 c，得到平行于 x 轴的直线 y = c。','Enter the y-coordinate to draw a horizontal line.');
 if(form==='vertical')return L('输入横坐标 c，得到平行于 y 轴的直线 x = c。','Enter the x-coordinate to draw a vertical line.');
 if(form==='through')return L('竖直线也可以用两点确定。画好后可直接拖动两点。','Two points also define a vertical line. Drag either point on the graph.');
 if(form==='foci'||form==='focusPoint')return kind==='ellipse'?L('距离和大于两焦点间的距离。','The sum exceeds the focal separation.'):L('距离差的绝对值介于 0 与两焦点间距之间。','The absolute difference lies between zero and the focal separation.');
 return L('支持分数、根号和 π，例如 √2 或 3/2。','Fractions, square roots and π are accepted. Try √2 or 3/2.')
}
function gbPointTitle(kind,form,key){
 if(key==='h')return kind==='circle'?L('圆心 O','Centre O'):kind==='parabola'?L('顶点 V','Vertex V'):L('中心 O','Centre O');
 const label=gbFieldTitle(kind,form,key)[1].split(' · ')[0];
 if(label==='V')return L('顶点 V','Vertex V');
 if(label.startsWith('F'))return L('焦点 ','Focus ')+label;
 return label
}
function gbQuickFields(kind,form,args){
 const input=(key,title,ph='')=>`<input data-gb-value="${key}" aria-label="${esc(title)}" placeholder="${ph}" autocomplete="off" spellcheck="false" value="${esc(String(+args[key].toPrecision(13)))}">`;
 const keys=kind==='point'?['x1','y1']:gbFormDefs[form][2];
 return keys.map(k=>{
  if(k==='k'||/^y\d$/.test(k))return '';
  if(k==='h'||/^x\d$/.test(k)){
   const name=kind==='point'?esc(form):gbPointTitle(kind,form,k),y=k==='h'?'k':'y'+k[1];
   return `<div class="gb-tuple" role="group" aria-label="${name}"><span>${name}</span><div><b>(</b>${input(k,name+' x','x')}<b>,</b>${input(y,name+' y','y')}<b>)</b></div></div>`
  }
  if(k==='angle'&&(form==='axes'||form==='eccAxes'))return gbDirectionSelect(args.angle,'data-gb-value="angle"');
  const [sym,help]=gbFieldTitle(kind,form,k);
  return `<label class="field"><span>${K(sym)} <small>${help}</small></span>${input(k,sym+' '+help)}</label>`
 }).join('')
}
// Paste a complete point into either cell. Commas inside functions belong
// to the expression and must not be mistaken for the coordinate separator.
function gbPastePoint(ev){
 const root=ev.target.closest('.gb-tuple');if(!root)return;
 let s=ev.clipboardData?.getData('text/plain')?.trim();if(!s)return;
 s=s.replaceAll('（','(').replaceAll('）',')').replaceAll('，',',');
 if(/^[\p{L}][\d₀₁₂₃₄₅₆₇₈₉′]*\s*\(.*\)$/u.test(s))s=s.slice(s.indexOf('('));
 function split(t){
  let depth=0,j=-1;
  for(let i=0;i<t.length;i++){
   if('([{'.includes(t[i]))depth++;
   if(')]}'.includes(t[i])&&--depth<0)return;
   if(t[i]===','&&!depth){if(j!==-1)return;j=i}
  }
  if(depth===0&&j>0&&j<t.length-1)return [t.slice(0,j).trim(),t.slice(j+1).trim()]
 }
 const v=split(s)||(s.startsWith('(')&&s.endsWith(')')?split(s.slice(1,-1)):null);
 if(!v||!v.every(Boolean))return;
 ev.preventDefault();
 $$('input',root).forEach((el,i)=>el.value=v[i]);ev.target.dispatchEvent(new Event('input',{bubbles:true}))
}
function gbQuick(kind='circle',form,init){
 if(kind==='point')return gbNewPoint();
 if(!gbInputKinds.includes(kind))kind='circle';
 const methods=gbForms(kind);
 if(!methods.includes(form))form=methods[0];
 const args=init||gbMethodArgs(null,kind,form)||{u:3,v:2};
 const fields=gbQuickFields(kind,form,args);
 const tabs=[...gbInputKinds,'point'].map(k=>button('gbQuick:'+k,'',gbKindLabel(k),k===kind?'active':'')).join('');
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
 gbInstallPointChoices();
 for(const input of $$('[data-gb-value]',modal)){input.oninput=gbPreviewQuick;input.onpaste=gbPastePoint;input.onfocus=()=>input.select?.()}
 gbPreviewQuick()
}
function gbReadArgs(){
 const args={};
 for(const el of $$('[data-gb-value]',modal)){
  let val;
  if(!el.value.trim())return null;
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
  const ratio=method.startsWith('ecc')&&o?'<div class="gb-ecc-preview">e = '+pretty(args.e,5)+(o.par?'　p = '+pretty(o.a,5):'　a = '+pretty(o.a,5)+'　b = '+pretty(o.b,5)+'　c = '+pretty(args.e*o.a,5))+'</div>':'';
  el.innerHTML='<div class="between"><strong>'+gbKindLabel(data.kind)+'</strong><span class="small">'+detail+'</span></div>'+formula(l?gbLineTex(l):o.tex)+ratio;
  button.disabled=false;return data
 }catch(e){el.innerHTML='<span class="danger">'+esc(e.message)+'</span>'}
}
function gbAddNow(){
 const data=gbPreviewQuick();if(!data)return;
 if(S.board.items.length>=48)return toast(L('画板已满','The board is full'));
 saveUndo();gbInsert(data);modal.close();render(true);extra.gbPicked=gbCurrent().id;gbBringIntoView(gbCurrent())
}
function gbBringIntoView(n,always=false){
 if(!n||!G)return;
 const o=n.conic;
 const p=n.line?gbLineFrame(n.line,S.view).p:o?{x:o.h,y:o.k}:n.single||n.fixed;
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
  el.value=gbEntryText(n);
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
 }else if(kind==='circle'){
  base.h=Math.round(S.view.x)+count%5;base.k=Math.round(S.view.y)-Math.floor(count/5)
 }
 saveUndo();gbInsert(base);render(true);extra.gbPicked=gbCurrent().id;gbBringIntoView(gbCurrent())
}
Object.assign(actions,{gbSolo(){
 if(!previewFormula()||editSpec?.gbId)return;
 const raw=$('formula-entry').value.trim();rememberInput(raw,S.mod);gbFinish(raw,true)
},gbQuick:(k,f)=>gbQuick(k,f),gbAddNow,gbEditor,gbBound(value){
 const n=gbCurrent();if(!n?.symbolic||gbLocked(n.item))return;
 inputNumber(n.prefix+'p.'+n.symbolic.name,+value);gbRefresh(n);gbBringIntoView(n)
}})
