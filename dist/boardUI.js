'use strict';
Object.assign(icons,{
 gbLink:'<path d="M4 12 19 5M4 12l15 7M19 5v14"/><circle cx="4" cy="12" r="2" fill="currentColor"/><circle cx="19" cy="5" r="2" fill="currentColor"/><circle cx="19" cy="19" r="2" fill="currentColor"/>',
 gbProtractor:'<path d="M2 18a10 10 0 0 1 20 0ZM12 8v3M5 11l2 2M19 11l-2 2M12 18l4-9"/><circle cx="12" cy="18" r="1.6" fill="currentColor"/>',
 gbEllipse:'<ellipse cx="12" cy="12" rx="10" ry="7"/>',
 gbParabola:'<path d="M20 3C-2 5-2 19 20 21"/>',
 gbHyperbola:'<path d="M3 2Q15 12 3 22M21 2Q9 12 21 22"/>'
});
const gbIcons={join:'gbLink',point:'point',line:'line',circle:'circle',ellipse:'gbEllipse',hyperbola:'gbHyperbola',parabola:'gbParabola',implicit:'wave'};
function gbName(n){
 if(n.fixed)return gbKindLabel('point')+' '+gbFixedName(n);
 const k=n.circleInfo?'circle':gbEffective(n);
 const i=compiled.gb?.filter(t=>(t.circleInfo?'circle':gbEffective(t))===k).indexOf(n)??-1;
 return gbKindLabel(k)+' '+(i<0?n.id:i+1)
}
function gbListRow(n){
 const {item:v,id}=n,sel=S.board.selected===id,shown=gbVisible(v);
 const kind=gbEffective(n),editable=gbMayEdit(n);
 const hint=L('直接修改方程','Edit equation in place');
 const tag=editable?`</span></button><button data-act="gbInline:${id}:row" class="gb-formula-button" title="${hint}" aria-label="${hint}"`:'<span';
 const end=editable?'</button>':'</span></span></button>';
 return `<div class="gb-item${sel?' selected':''}${shown?'':' off'}" style="--series:${v.color}" data-gb-row="${id}">
 <button data-act="gbPick:${id}" class="gb-object${editable?' gb-title-button':''}" aria-pressed="${sel}"><i>${I(gbIcons[kind],19)}</i><span>
 <b id="gbName${id}">${gbName(n)}</b>${tag}><span class="gb-row-math" id="gbEq${id}"></span>${end}
 ${gbLocked(v)?ib('gbLock:'+id,'lock-keyhole',L('解锁图形','Unlock object'),'blue',15):''}
 ${ib('gbEye:'+id,shown?'eye':'eye-off',shown?L('隐藏图形','Hide object'):L('显示图形','Show object'),'',16)}
 ${ib('gbDelete:'+id,'x',L('移除图形','Remove object'),'',16)}</div>`
}
function gbInspector(n){
 if(!n)return '<p class="small">'+L('输入方程，或按已知条件添加图形。','Enter an equation or choose a construction.')+'</p>';
 if(gbCaseLine(n))return '<div id="gbInspector"></div>';
 if(n.item.binding)return gbBoundInspector(n);
 if(n.fixed)return gbFixedInspector(n);
 if(n.join)return gbJoinInspector(n);
 const {item:v,prefix:p,model}=n,kind=gbEffective(n),method=gbMethod(n),locked=gbLocked(v),par=kind==='parabola',hyp=kind==='hyperbola',circ=kind==='circle';
 const methods=gbForms(kind);
 if(v.form&&!methods.includes(v.form))methods.push(v.form);
 if(model||v.family)methods.unshift('source');
 const choices=methods.map(f=>{
  const blocked=(f!==method&&f!=='source'&&(n.problem||f==='horizontal'&&(n.line?.vertical||n.line?.k!==0)||f==='vertical'&&!n.line?.vertical||f==='slope'&&n.line?.vertical||f==='pointSlope'&&n.line?.vertical||f==='intercepts'&&(!n.line?.k||!n.line?.c)));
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
  controls=group(q.filter(k=>k!=='angle'||v.form!=='eccAxes').map(k=>k==='angle'?field(k,v.form,-180,180,1,path):
   k==='e'?field(k,v.form,hyp&&v.form!=='eccLine'?1.01:.01,hyp||v.form==='eccLine'?3:.99,.01,path):
   field(k,v.form,k==='a'?.05:-6,6,v.form==='general'?.01:.05,path)).join(''));
  if(v.form==='eccAxes')controls=gbDirectionSelect(v.args.angle)+controls;
  more='<p class="small">'+gbMethodHint(v.basis,v.form)+'</p>'
 }else if(kind==='line'){
  const pins=v.pins?.filter(Boolean)||[];
  if(pins.length){
   const names=pins.map(id=>esc(gbFixedName(gbNode(id)))).join(english?', ':'、');
   controls='<div class="between gb-pinned"><strong>'+L('经过定点 ','Through ')+names+'</strong>'+button('gbUnpin:'+n.id,'',L('解除绑定','Detach'),'tiny-action')+'</div>'
  }
  if(pins.length<2)controls+=check(p+'vertical',L('竖直线','Vertical'))+group(method==='horizontal'&&!pins.length?field('c',method)+field('m','slope',-4,4):
   (n.line.vertical?'':field('m',method,-4,4))+(pins.length?'':field('c',method)));
  if(!pins.length&&['vertical','horizontal'].includes(method))more='<p class="small gb-intercept-tip">'+
   (n.line.vertical?L('沿 x 轴拖动绿色交点可平移竖直线。','Drag the green intercept along the x-axis.'):L('沿 y 轴拖动绿色交点可平移水平线。','Drag the green intercept along the y-axis.'))+'</p>'
 }else{
  controls=group(field('a',method,.1,7)+(par||circ?'':field('b',method,.1,7)+slider(p+'ecc','e',hyp?1.01:0,hyp?3:.99,.01,'离心率')));
  if(!par&&!circ)controls=gbDirectionSelect(n.data.angle||0)+controls;
  more=smartGroup(par?L('顶点与方向','Vertex and orientation'):L(circ?'平移圆心':'平移中心','Move centre'),group(field('h',method)+field('k',method)+(par?field('angle',method,-180,180,1):'')),!!(n.data.h||n.data.k||n.data.angle));
  if(!par&&!circ)more+=smartGroup(L('离心率与半轴','Eccentricity and axes'),formula(hyp?'e=\\sqrt{1+b^2/a^2}':'e=\\sqrt{1-\\min(a,b)^2/\\max(a,b)^2}')+'<p class="small">'+(hyp?L('固定实半轴 a，增大 e，渐近线变陡。','Hold a fixed. Increasing e steepens the asymptotes.'):L('保持长半轴不变，e 越大，椭圆越扁。','For fixed major radius, larger e flattens the ellipse.'))+'</p>')
 }
 const show=n.conic?check(p+'focus',circ?L('标出圆心','Mark centre'):par?L('焦点与准线','Focus and directrix'):hyp?L('焦点与渐近线','Foci and asymptotes'):L('标出焦点','Mark foci')):'';
 const links=(n.conic||n.line?button('geoParam','route','参数方程','tiny-action')+button('geoPolar','radar','极坐标表示','tiny-action'):'')+
  (n.tree?button('gbPlot','wave',L('隐式曲线','Implicit plot'),'tiny-action'):'');
 return '<div class="gb-inspector" id="gbInspector">'+header+
 '<div id="gbLive"'+gbLiveAttributes(n)+' style="--series:'+v.color+'"></div><div id="gbDemoTools" data-curve="'+(n.conic?.type||'')+'">'+gbDemoTools(n)+'</div>'+
 '<fieldset class="smart-block" '+(locked?'disabled':'')+'>'+controls+'<div id="gbFamily"></div>'+more+'</fieldset>'+
 (locked?'<p class="small">'+L('图形已固定，解锁后可修改。','Unlock to edit this object.')+'</p>':'')+
 '<div id="gbMetrics"></div>'+show+
 (gbFocusEditable(n)?'<p class="gb-focus-help small">'+L('沿焦轴拖动紫色焦点，双击可设坐标。按住 Alt 暂停吸附。','Drag a focus along its axis. Double-click to edit it. Alt bypasses snapping.')+'</p>':'')+(links?row(links,'smart-links gb-links'):'')+'</div>'
}
function gbPanel(){
 if(S.board.lesson)return gbLessonPanel();
 const nodes=compiled.gb,n=gbCurrent();
 const top=row(button('gbEditor','square-function',L('输入方程','Equation'),'primary')+button('gbQuick','plus',L('按参数作图','Construct'),'outline'),'gb-create');
 const shelf='<div class="gb-shelf">'+['circle','ellipse','hyperbola','parabola','line','point'].map(k=>button(k==='point'?'gbNewPoint':'seg:type:'+k,gbIcons[k],gbKindLabel(k),'',L('添加','Add ')+gbKindLabel(k),16)).join('')+'</div>';
 const circle=gbShape()?.conic?.circ?gbShape():nodes.find(q=>q.conic?.circ&&gbVisible(q.item));
 const actions=section(L('画板','Board')+' <small>'+nodes.length+'</small>',row(
  button('gbNames','tags',L('点名','Labels'),'tiny-action',L('修改点名与标注位置','Edit point names and labels'),15)+
  button('gbCircle'+(circle?':'+circle.id:''),'circle',L('圆的定理','Circle lab'),'tiny-action','',15)+
  (nodes.length?ib('gbFit','scan',L('适应画板图形','Fit objects'),'',16)+ib('gbClear','trash-2',L('清空画板','Clear board'),'',15):''),'gb-small'));
 // Keep the two sources and the detach action together, ahead of chord tools.
 const details=gbInspector(n),tools='<div id="gbFocusTools"></div>';
 return '<div class="gb-panel">'+gbCasePanel()+top+shelf+actions+'<div class="gb-list">'+nodes.map(gbListRow).join('')+'</div>'+
 (nodes.length?'<div class="gb-visibility">'+geoToggle()+check('board.coords',L('交点坐标','Intersections'))+'</div>':'')+
 (n?.item.binding?details+tools:tools+details)+'</div>'
}
function gbMetrics(n){
 const o=n?.conic;if(!o)return '';
 const coord=p=>pointCanvas(p,4);
 const centre=coord({x:o.h,y:o.k});
 if(o.circ)return fact(L('圆心','Centre'),centre)+fact(L('半径','Radius'),pretty(o.a,6))+fact(L('周长 · 面积','Perimeter · area'),pretty(TAU*o.a,4)+' · '+pretty(PI*o.a*o.a,4));
 if(o.par)return gbDemoMetrics(o)+fact(L('顶点','Vertex'),centre)+fact(L('焦点','Focus'),coord(o.fs[0]))+formula(shortExpr(gbPolyTree({A:0,B:0,C:0,D:o.c,E:o.s,F:o.a-o.h*o.c-o.k*o.s}))+'=0')+'<p class="small">'+L('上式为准线，离心率为 1。','The equation above is the directrix. Eccentricity is 1.')+'</p>';
 return gbDemoMetrics(o)+fact(L('中心','Centre'),centre)+(o.fs.length?o.fs.map((p,i)=>fact(esc(gbNamed(gbPointKey(n,'focus'+i),'F'+(i?'₂':'₁'))),coord(p))).join(''):'')
}
function gbSyncPanel(){
 const n=gbCurrent();
 for(const node of compiled.gb){
  const el=$('gbEq'+node.id);if(!el)continue;
  const html=node.paused?L('等待两点','Waiting'):node.join?'<span data-no-i18n>'+esc(gbJoinDescription(node))+'</span>':K(node.conic?.tex||node.tex||'');
  syncHTML(el,html);$('gbName'+node.id).textContent=gbName(node)
 }
 if(n?.item.binding&&$('gbBoundLive'))syncHTML($('gbBoundLive'),gbBoundLive(n));
 if(n?.join&&$('gbJoinLive'))syncHTML($('gbJoinLive'),gbJoinRows(n));
 if(n?.line&&!n.item.form&&$('gbForm')){
  const method=gbMethod(n),select=$('gbForm');
  if(select.value!==method)select.value=method;
  const tip=$('controls').querySelector('.gb-intercept-tip');if(tip)tip.hidden=method==='slope';
  for(const op of select.options){
   if(op.value==='horizontal')op.disabled=n.line.vertical||n.line.k!==0;
   if(op.value==='intercepts')op.disabled=n.line.vertical||!n.line.k||!n.line.c
  }
 }
 if(n&&$('gbLive')){
  if(!$('gbLive').classList.contains('editing'))syncHTML($('gbLive'),gbLiveTex(n));
  syncHTML($('gbFamily'),gbFamilyNote(n));
  syncHTML($('gbMetrics'),gbMetrics(n));
  gbSyncDemoTools(n);
  if($('gbRelation'))syncHTML($('gbRelation'),gbDemoReport(n));
  $('gbActiveName').textContent=gbName(n)
 }
 if($('gbFocusTools'))syncHTML($('gbFocusTools'),n?.fixed||n?.join?gbMeasurePanel():gbQuickTools());
 if(n?.fixed&&$('gbFixedNow')){
  $('gbFixedNow').textContent=pointCanvas(n.fixed,6);
  // Intersections are available after the first paint of a new point.
  syncHTML($('gbLinkPoint'),gbJoinCandidates().length?
   button('gbJoinFixed:'+n.id,'gbLink',L('连接两个交点','Connect to intersections'),'outline full'):'')
 }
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
  (pair.length?fact(L('弦长','Chord length'),(exact?exact+' ≈ ':'')+pretty(pair.length,6))+fact(L('弦中点 ','Midpoint ')+esc(gbNamed(gbPairKey(pair,'mid'),'M')),pointCanvas(pair.mid,5)):'')+
  result(L('以中心或顶点到直线的垂足为起点，沿直线移动有向距离 t，代入曲线方程。','Measure signed distance t along the line from the perpendicular foot of the centre or vertex. Substitute into the conic.')+
  formula(poly+'=0')+(abs(u)<1e-14?L('化为一次或常数方程','Linear or constant equation'):'Δ ≈ '+pretty(tangent?0:disc,6)))
}
function gbQuickTools(){
 const b=S.board,n=gbRuler(),o=gbShape();
 const p=gbPairFor(o,n);
 let s=gbMeasurePanel()+gbBindButton(gbCurrent());
 if(n?.item.clipTo)s+=button('gbClip:0','line',L('恢复直线延长部分','Show extensions'),'tiny-action');
 if(p?.length){
  s+='<div class="gb-chord"><div class="between"><strong>'+L('弦长 ','Chord ')+(schoolNumbers.chord(p)||pretty(p.length,5))+'</strong>'+
   (o.conic.closed&&!n.item.clipTo?button('gbClip:'+o.id,'line',L('只看弦','Chord only'),'tiny-action','',16):'')+'</div>'+
   '<div class="gb-jumps">'+gbJoinButton(p)+button('gbLocate:mid','locate',L('定位中点 ','Midpoint ')+esc(gbNamed(gbPairKey(p,'mid'),'M')),'tiny-action','',15)+
   (p.arcs?p.arcs.map((q,i)=>button('gbLocate:'+i,'',esc(q.label.slice(0,-1)+gbNamed(gbPairKey(p,'arc'+i),q.label.slice(-1))),'tiny-action')).join(''):'')+'</div></div>'
 }
 if(!gbCurrent()?.join)for(const t of cache.gb.links)if(t.line===n&&(t.curve===o||t.line===gbCurrent())){
  if(!t.n.item.case18)s+=gbJoinValue(t.n);
  s+=gbJoinDisplay(t.n,true)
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

function gbDirectionSelect(angle,attrs='id="gbOrientation"'){
 const val=gbMod(angle,180);
 const choices=[[0,L('横向 · 平行 x 轴','Horizontal · x')],[90,L('竖向 · 平行 y 轴','Vertical · y')]];
 if(val!==0&&val!==90)choices.unshift([val,pretty(angle,5)+'°']);
 const options=choices.map(([v,text])=>'<option value="'+v+'" '+(v===val?'selected':'')+'>'+text+'</option>').join('');
 return '<label class="field gb-direction">'+L('半轴 a 的方向','Direction of a')+'<select '+attrs+'>'+options+'</select></label>'
}
document.addEventListener('change',e=>{
 if(e.target.id!=='gbOrientation'||!gbEnabled())return;
 const n=gbCurrent();if(!n?.conic||gbLocked(n.item))return;
 saveUndo();(n.item.form?n.item.args:n.data).angle=+e.target.value;render()
});
