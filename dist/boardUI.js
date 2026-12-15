'use strict';
Object.assign(icons,{
 gbProtractor:'<path d="M2 18a10 10 0 0 1 20 0ZM12 8v3M5 11l2 2M19 11l-2 2M12 18l4-9"/><circle cx="12" cy="18" r="1.6" fill="currentColor"/>',
 gbEllipse:'<ellipse cx="12" cy="12" rx="10" ry="7"/>',
 gbParabola:'<path d="M20 3C-2 5-2 19 20 21"/>',
 gbHyperbola:'<path d="M3 2Q15 12 3 22M21 2Q9 12 21 22"/>'
});
const gbIcons={line:'line',circle:'circle',ellipse:'gbEllipse',hyperbola:'gbHyperbola',parabola:'gbParabola',implicit:'wave'};
function gbName(n){
 const k=n.circleInfo?'circle':gbEffective(n);
 const i=compiled.gb?.filter(t=>(t.circleInfo?'circle':gbEffective(t))===k).indexOf(n)??-1;
 return gbKindLabel(k)+' '+(i<0?n.id:i+1)
}
function gbListRow(n){
 const {item:v,id}=n,sel=S.board.selected===id,shown=gbVisible(v);
 const kind=gbEffective(n);
 return `<div class="gb-item${sel?' selected':''}${shown?'':' off'}" style="--series:${v.color}" data-gb-row="${id}">
 <button data-act="gbPick:${id}" class="gb-object" aria-pressed="${sel}"><i>${I(gbIcons[kind],19)}</i><span>
 <b id="gbName${id}">${gbName(n)}</b><span class="gb-row-math" id="gbEq${id}"></span></span></button>
 ${gbLocked(v)?ib('gbLock:'+id,'lock-keyhole',L('解锁图形','Unlock object'),'blue',15):''}
 ${ib('gbEye:'+id,shown?'eye':'eye-off',shown?L('隐藏图形','Hide object'):L('显示图形','Show object'),'',16)}
 ${ib('gbDelete:'+id,'x',L('移除图形','Remove object'),'',16)}</div>`
}
function gbInspector(n){
 if(!n)return '<p class="small">'+L('输入方程，或按已知条件添加图形。','Enter an equation or choose a construction.')+'</p>';
 const {item:v,prefix:p,model}=n,kind=gbEffective(n),method=gbMethod(n),locked=gbLocked(v),par=kind==='parabola',hyp=kind==='hyperbola',circ=kind==='circle';
 const methods=gbForms(kind);
 if(v.form&&!methods.includes(v.form))methods.push(v.form);
 if(model||v.family)methods.unshift('source');
 const choices=methods.map(f=>{
  const blocked=(f!==method&&f!=='source'&&(n.problem||f==='vertical'&&!n.line?.vertical||f==='slope'&&n.line?.vertical||f==='pointSlope'&&n.line?.vertical||f==='intercepts'&&(!n.line?.k||!n.line?.c)));
  return `<option value="${f}" ${f===method?'selected':''} ${blocked?'disabled':''}>${f==='source'?L('原式与参数','Original equation'):gbFormLabel(f)}</option>`
 }).join('');
 const header='<div class="gb-head"><span class="model-badge" style="--series:'+v.color+'" id="gbActiveName">'+gbName(n)+'</span>'+
  (methods.length>1?'<select class="gb-select" id="gbForm" aria-label="'+L('切换表达式','Equation form')+'" '+(locked?'disabled':'')+'>'+choices+'</select>':'<span class="grow"></span>')+
  (locked?'':ib('gbEditor:'+n.id,'square-pen',L('编辑方程','Edit equation'),'',16))+
  ib(n.id===1?'lockGeo':'gbLock:'+n.id,locked?'lock-keyhole':'lock-keyhole-open',locked?L('解锁图形','Unlock object'):L('固定图形','Lock object'),locked?'blue':'',16)+'</div>';
 let controls='',more='';
 const field=(key,form,lo=-6,hi=6,step=.05,path=p)=>{
  const [label,help]=gbFieldTitle(kind,form,key);
  return slider(path+key,label,lo,hi,step,help,true,undefined,label+' '+help)
 };
 const group=s=>'<div class="sliders smart-sliders">'+s+'</div>';
 if(model){
  const letters=model.fields.filter(d=>d.letter),other=model.fields.filter(d=>!d.letter&&d.id!=='gain');
  const rows=arr=>group(arr.map(d=>smartSlider({...d,loc:p+d.loc,label:d.letter?L('自由参数','Parameter'):tr(d.label)})).join(''));
  controls=rows(letters);
  if(!n.symbolic&&other.length)more+=smartGroup(L('调整系数','Coefficients'),rows(other),!letters.length);
  if(!n.symbolic)more+=smartGroup(L('平移与伸缩','Shift and scale'),rows(model.moves)+group(slider(p+'level','λ',-5,5,.05,L('等值','Level'))));
 }else if(v.form){
  const path=gbItemPath(v)+'args.',q=gbFormDefs[v.form][2];
  controls=group(q.map(k=>k==='angle'?field(k,v.form,-180,180,1,path):field(k,v.form,-6,6,v.form==='general'?.01:.05,path)).join(''));
  more='<p class="small">'+gbMethodHint(v.basis,v.form)+'</p>'
 }else if(kind==='line'){
  controls=check(p+'vertical',L('竖直线','Vertical'))+group((n.line.vertical?'':field('m',method,-4,4))+field('c',method))
 }else{
  controls=group(field('a',method,.1,7)+(par||circ?'':field('b',method,.1,7)+slider(p+'ecc','e',hyp?1.01:0,hyp?3:.99,.01,'离心率')));
  more=smartGroup(par?L('顶点与方向','Vertex and orientation'):circ?L('平移圆心','Move centre'):L('中心与方向','Centre and orientation'),group(field('h',method)+field('k',method)+(circ?'':field('angle',method,-180,180,1))),!!(n.data.h||n.data.k||n.data.angle));
  if(!par&&!circ)more+=smartGroup(L('离心率与半轴','Eccentricity and axes'),formula(hyp?'e=\\sqrt{1+b^2/a^2}':'e=\\sqrt{1-\\min(a,b)^2/\\max(a,b)^2}')+'<p class="small">'+(hyp?L('固定实半轴 a，增大 e，渐近线变陡。','Hold a fixed. Increasing e steepens the asymptotes.'):L('保持长半轴不变，e 越大，椭圆越扁。','For fixed major radius, larger e flattens the ellipse.'))+'</p>')
 }
 const show=n.conic?check(p+'focus',circ?L('标出圆心','Mark centre'):par?L('焦点与准线','Focus and directrix'):hyp?L('焦点与渐近线','Foci and asymptotes'):L('标出焦点','Mark foci')):'';
 const links=(n.conic||n.line?button('geoParam','route','参数方程','tiny-action')+button('geoPolar','radar','极坐标表示','tiny-action'):'')+
  (n.tree?button('gbPlot','wave',L('隐式曲线','Implicit plot'),'tiny-action'):'');
 return '<div class="gb-inspector" id="gbInspector">'+header+
 '<div id="gbLive" style="--series:'+v.color+'"></div>'+
 '<fieldset class="smart-block" '+(locked?'disabled':'')+'>'+controls+'<div id="gbFamily"></div>'+more+'</fieldset>'+
 (locked?'<p class="small">'+L('图形已固定，解锁后可修改。','Unlock to edit this object.')+'</p>':'')+
 '<div id="gbMetrics"></div>'+show+(links?row(links,'smart-links gb-links'):'')+'</div>'
}
function gbPanel(){
 if(S.board.lesson)return gbLessonPanel();
 const nodes=compiled.gb,n=gbCurrent();
 const top=row(button('gbEditor','square-function',L('输入方程','Equation'),'primary')+button('gbQuick','plus',L('按参数作图','Construct'),'outline'),'gb-create');
 const shelf='<div class="gb-shelf">'+['circle','ellipse','hyperbola','parabola','line'].map(k=>button('seg:type:'+k,gbIcons[k],gbKindLabel(k),'',L('添加','Add ')+gbKindLabel(k),16)).join('')+'</div>';
 const circle=gbShape()?.conic?.circ?gbShape():nodes.find(q=>q.conic?.circ&&gbVisible(q.item));
 const actions=section(L('画板','Board')+' <small>'+nodes.length+'</small>',row(
  button('gbCircle'+(circle?':'+circle.id:''),'circle',L('圆的定理','Circle lab'),'tiny-action','',15)+
  (nodes.length?ib('gbFit','scan',L('适应画板图形','Fit objects'),'',16)+ib('gbClear','trash-2',L('清空画板','Clear board'),'',15):''),'gb-small'));
 return '<div class="gb-panel">'+top+shelf+actions+'<div class="gb-list">'+nodes.map(gbListRow).join('')+'</div>'+
 (nodes.length?'<div class="gb-visibility">'+geoToggle()+check('board.coords',L('交点坐标','Intersections'))+'</div>':'')+
 '<div id="gbFocusTools"></div>'+gbInspector(n)+'</div>'
}
function gbMetrics(n){
 const o=n?.conic;if(!o)return '';
 const coord=p=>pointCanvas(p,4);
 const centre=coord({x:o.h,y:o.k});
 if(o.circ)return fact(L('圆心','Centre'),centre)+fact(L('半径','Radius'),pretty(o.a,6))+fact(L('周长 · 面积','Perimeter · area'),pretty(TAU*o.a,4)+' · '+pretty(PI*o.a*o.a,4));
 if(o.par)return fact(L('顶点','Vertex'),centre)+fact(L('焦点','Focus'),coord(o.fs[0]))+formula(shortExpr(gbPolyTree({A:0,B:0,C:0,D:o.c,E:o.s,F:o.a-o.h*o.c-o.k*o.s}))+'=0')+'<p class="small">'+L('上式为准线，离心率为 1。','The equation above is the directrix. Eccentricity is 1.')+'</p>';
 return fact(L('中心','Centre'),centre)+(o.fs.length?o.fs.map((p,i)=>fact('F'+(i?'₂':'₁'),coord(p))).join(''):'')
}
function gbSyncPanel(){
 const n=gbCurrent();
 for(const node of compiled.gb){
  const el=$('gbEq'+node.id);if(!el)continue;
  const html=K(node.conic?.tex||node.tex||'');
  syncHTML(el,html);$('gbName'+node.id).textContent=gbName(node)
 }
 if(n&&$('gbLive')){
  syncHTML($('gbLive'),gbLiveTex(n));
  syncHTML($('gbFamily'),gbFamilyNote(n));
  syncHTML($('gbMetrics'),gbMetrics(n));
  $('gbActiveName').textContent=gbName(n)
 }
 if($('gbFocusTools'))syncHTML($('gbFocusTools'),gbQuickTools());
 const list=$('controls').querySelector('.gb-list'),sel=list?.querySelector('.selected');
 if(sel&&list._sel!==n?.id){
  if(sel.offsetTop+sel.offsetHeight>list.scrollTop+list.clientHeight||sel.offsetTop<list.scrollTop)list.scrollTop=Math.max(0,sel.offsetTop-24);
  list._sel=n?.id
 }
}
function gbPairText(pair){
 if(!pair?.cut)return '';
 const {u,v,w,kind,disc,tangent}=pair.cut,exact=schoolNumbers.chord(pair);
 const poly=shortExpr(gbPolyTree({A:u,B:0,C:0,D:v,E:0,F:w})).replaceAll('x','t');
 return section(L('位置关系','Relative position'),'<b class="blue">'+tr(kind)+'</b>')+
  (pair.length?fact(L('弦长','Chord length'),(exact?exact+' ≈ ':'')+pretty(pair.length,6))+fact(L('弦中点 M','Midpoint M'),pointCanvas(pair.mid,5)):'')+
  result(L('以中心或顶点到直线的垂足为起点，沿直线移动有向距离 t，代入曲线方程。','Measure signed distance t along the line from the perpendicular foot of the centre or vertex. Substitute into the conic.')+
  formula(poly+'=0')+(abs(u)<1e-14?L('化为一次或常数方程','Linear or constant equation'):'Δ ≈ '+pretty(tangent?0:disc,6)))
}
function gbQuickTools(){
 const b=S.board,n=gbRuler(),o=gbShape();
 const p=gbPairFor(o,n);
 let s=gbMeasurePanel();
 if(n?.item.clipTo)s+=button('gbClip:0','line',L('恢复直线延长部分','Show extensions'),'tiny-action');
 if(p?.length){
  s+='<div class="gb-chord"><div class="between"><strong>'+L('弦长 ','Chord ')+(schoolNumbers.chord(p)||pretty(p.length,5))+'</strong>'+
   (o.conic.closed&&!n.item.clipTo?button('gbClip:'+o.id,'line',L('只看弦','Chord only'),'tiny-action','',16):'')+'</div>'+
   '<div class="gb-jumps">'+button('gbLocate:mid','locate',L('定位中点 M','Midpoint M'),'tiny-action','',15)+
   (p.arcs?p.arcs.map((q,i)=>button('gbLocate:'+i,'',q.label,'tiny-action')).join(''):'')+'</div></div>'
 }
 return s
}
function gbReadout(){
 const a=gbShape(),b=gbRuler(),pair=gbPairFor(a,b),scene=cache.gb;
 let text='';
 if(a&&b&&gbVisible(a.item)&&gbVisible(b.item)){
  const selector=(chosen,line)=>'<select aria-label="'+(line?L('选择直线','Choose line'):L('选择曲线','Choose curve'))+'" data-gb-pair="'+(line?'line':'curve')+'">'+scene.nodes.filter(n=>!!n.line===line).map(n=>'<option value="'+n.id+'" '+(n===chosen?'selected':'')+'>'+gbName(n)+'</option>').join('')+'</select>';
  text=row(selector(a,false)+I('cross',16)+selector(b,true),'gb-pair')+gbPairText(pair)
 }
 if(scene.cross.length){
  text+=section(L('全部交点','All intersections')+' <small>'+scene.cross.length+'</small>')+
   '<div class="gb-cross-list">'+points(scene.cross,'gbCross',scene.cross.length)+'</div>'
 }
 if(scene.nodes.some(n=>!n.conic&&!n.line))text+='<p class="small">'+L('一般隐式曲线在可见范围内数值求交。放大局部可检查细节。','General implicit curves use numerical intersections in the viewport. Zoom in to inspect details.')+'</p>';
 setReadout(text)
}
