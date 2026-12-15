'use strict';
const gbKinds=['ellipse','circle','hyperbola','parabola','implicit','line','point','join'];
const gbStyleNames=['solid','dashed','dotted','dashdot'];
function gbEnabled(s=S){return s.mod==='geo'&&!s.exam&&!s.pivot&&!s.threeCircles}
function gbKindLabel(k){
 return k==='join'?L('联动线','Links'):k==='point'?L('定点','Point'):k==='line'?L('直线','Line'):k==='implicit'?L('隐式曲线','Implicit'):tr(variations.geo[k])
}
function gbKey(n){return String.fromCharCode(65+n%26)+(n>=26?1+Math.floor(n/26):'')}
function gbStyle(id,kind,color){return {id,kind,color,width:kind==='line'?2.6:3,dash:'solid',hidden:false,locked:false}}
function gbDefaults(s){
 return {
  // The two original objects still read the v1 fields. Older worksheets,
  // the examples and their slope / eccentricity sliders remain editable.
  items:[gbStyle(1,s.type,colors[0]),gbStyle(2,'line',colors[1])],next:3,
  selected:1,curve:1,line:2,coords:false,names:true,special:true,vertices:false,centers:true,foci:true,angleLabels:false,equations:false,weak:true,
  chordLabels:false,tags:{}
 }
}
function gbItem(id){return S.board?.items.find(v=>v.id===id)}
function gbVisible(item){return item&&!item.hidden&&!gbTriangleMasks(item)&&(S.showLine!==false||!['line','join'].includes(item.kind)&&!gbNode(item.id)?.line)}
function gbLocked(item){return item.id===1&&!item.local?!!S.geoLock:item.locked}
function gbData(item){return item.id<=2&&!item.local?S:item}
function gbPath(item){return item.id<=2&&!item.local?'':gbItemPath(item)}
function gbNode(id){return compiled.gb?.find(q=>q.id===id)}
function gbCurrent(){return gbNode(S.board.selected)}
function gbShape(){return gbNode(S.board.curve)}
function gbRuler(){return gbNode(S.board.line)}
function gbParse(source,previous){
 const s=source.trim().replace(/^[A-Za-z]\s*[:：]\s*/,'').replace(/\$/g,'').replace(/＝/g,'=');
 if(!s||s.length>1100)throw Error(L('请填写不超过 1100 字符的方程','Enter an equation of up to 1100 characters'));
 const textbook=gbTextbook(s,previous);if(textbook)return textbook;
 if(/[<>≤≥≠]|==|!=/.test(s))throw Error(L('请输入等式，不支持不等式区域','Use an equality, not an inequality region'));
 const pair=s.split(/(?<![<>=!])=(?!=)/);
 if(pair.length>2||pair.some(t=>!t.trim()))throw Error(L('每次输入一条完整方程','Enter one complete equation at a time'));
 const vars='xy'+params;
 const parts=pair.map(t=>compile(t,vars));
 const raw=pair.length===2?'('+pair[0]+')-('+pair[1]+')':s;
 const math=compile(raw,vars);
 if(!math.used.some(k=>k==='x'||k==='y'))throw Error(L('方程须含 x 或 y','Include x or y in the equation'));
 const tex=parts.map(t=>t.tex).join('=')+(pair.length===1?'=0':'');
 return {raw,tex,tree:math.ast,used:math.used.filter(k=>k!=='x'&&k!=='y')}
}
function gbConvertEquation(source,previous){
 const {raw,tree,used,given}=gbParse(source,previous);
 if(given)return given;
 const o=!used.length&&conicData(tree);
 if(o&&Object.values(o).every(v=>typeof v!=='number'||finite(v)&&abs(v)<=1e7)){
  const direct=gbDirectForm(o,source);if(direct)return direct;
  const coeff=gbQuadratic(tree);
  if(o.type==='line'&&coeff&&!/^\s*[xy]\s*[=＝]/.test(source)){
   const [A,B,C]=[coeff.D,coeff.E,coeff.F].map(rawNum);
   if([A,B,C].every(finite))return gbPack('line','lineABC',{A,B,C})
  }
  if(o.type==='circle'&&coeff&&(/(?:^|[^a-z])x\s*(?:\^\s*\{?2|²)/i.test(source)||!source.includes('('))){
   const d=rawNum(coeff.A),[D,E,F]=[coeff.D,coeff.E,coeff.F].map(v=>rawNum(v)/d);
   if([D,E,F].every(finite)&&(D||E))return gbPack('circle','circleDEF',{D,E,F})
  }
  if(coeff&&['ellipse','hyperbola','parabola'].includes(o.type)&&!/[/]|frac|[()]/.test(source)&&!/[=＝]\s*[^0]/.test(source.trim())){
   const values=Object.fromEntries(Object.entries(coeff).map(([k,v])=>[k,rawNum(v)]));
   if(Object.values(values).every(x=>finite(x)&&abs(x)<=1e7))return gbPack(o.type,'general',values)
  }
  return gbStandard(o)
 }
 const p={};
 const family=gbCircleInfo(tree);
 for(const k of used)p[k]=previous?.p?.[k]??(family?.name===k?1:({a:4,b:2,r:3,h:0,k:0}[k]??1));
 return {kind:'implicit',raw,p,tune:{},level:0,focus:true}
}
function gbBuildImplicit(v){
 return smartExpression(v.raw,'xy','tune',{state:v,locusScale:true,special:implicitSpecial,title:L('隐式曲线','Implicit curve'),
  moves:[['dx','水平平移','h'],['dy','竖直平移','k']]})
}
function gbValidStyle(it){
 return /^#[a-fA-F0-9]{6}$/.test(it.color)&&gbStyleNames.includes(it.dash)&&finite(it.width)&&it.width>=1&&it.width<=8
}
function gbValidate(s){
 const b=s.board;
 if(!b)return;
 const bad=()=>{throw Error(L('作品中的几何对象无效','Invalid geometry in project'))};
 const number=n=>finite(n)&&abs(n)<=1e8;
 if(!gbEnabled(s)||!Array.isArray(b.items)||b.items.length>48||!Number.isSafeInteger(b.next)||b.next<3||b.next>1e8)bad();
 for(const k of ['coords','special','centers','foci','angleLabels','equations','weak','chordLabels'])if(typeof b[k]!=='boolean')bad();
 gbCheckNotes(b,bad);
 const ids=new Set();
 for(const item of b.items){
  if(!item||!Number.isSafeInteger(item.id)||item.id<1||item.id>=b.next||ids.has(item.id)||!gbKinds.includes(item.kind)||!gbValidStyle(item))bad();
  if(typeof item.hidden!=='boolean'||typeof item.locked!=='boolean')bad();
  ids.add(item.id);
  if(item.pins!=null){
   if(item.kind!=='line'||item.form||!item.ends||!Array.isArray(item.pins)||item.pins.length!==2)bad();
   item.pins.forEach((id,i)=>{
    if(id===null)return;
    const q=b.items.find(n=>n?.id===id&&n.kind==='point');
    if(!q||!item.ends[i]||locDist(q,item.ends[i])>1e-7)bad()
   })
  }
  if(item.tangentTo!=null&&(item.kind!=='line'||item.tangentTo===item.id||!b.items.some(q=>q?.id===item.tangentTo)))bad();
  if(!item.local&&(item.id===1&&item.kind!==s.type||item.id===2&&item.kind!=='line'))bad();
  gbAssertArgs(item,bad);gbValidateConstruction(item,bad);gbCheckDemo(item,bad);
  const v=item.id<=2&&!item.local?s:item;
  if(item.kind==='join')gbJoinValid(item,b.items,bad);
  else if(item.kind==='point'){
   if(item.id<3||item.form||item.family||!number(v.x)||!number(v.y))bad()
  }else if(item.kind==='line'){
   if(!number(v.m)||!number(v.c)||typeof v.vertical!=='boolean')bad();
   if(item.ends){
    const n=normalLine({k:v.m,c:v.c,vertical:v.vertical});
    if(!Array.isArray(item.ends)||item.ends.length!==2||item.ends.some(q=>!q||!number(q.x)||!number(q.y)||abs(q.x*n.nx+q.y*n.ny-n.c)>1e-6*Math.max(1,abs(n.c))))bad()
   }
  }else if(item.kind==='implicit'){
   if(typeof v.raw!=='string'||!number(v.level))bad();
   for(const o of [v.p,v.tune])if(!o||typeof o!=='object'||Array.isArray(o)||!Object.values(o).every(number))bad();
   compile(v.raw,'xy'+params);gbBuildImplicit(structuredClone(v))
  }else if(!number(v.h)||!number(v.k)||!number(v.a)||v.a<=0||!number(v.angle??0)||
    !['circle','parabola'].includes(item.kind)&&(!number(v.b)||v.b<=0))bad()
 }
 gbCheckBindings(b.items,bad);
 for(const key of ['selected','line','curve'])if(b[key]!=null&&!ids.has(b[key]))bad();
 for(const it of b.items)if(it.clipTo!=null&&(!ids.has(it.clipTo)||it.clipTo===it.id||!['line','implicit'].includes(it.kind)))bad();
 if(b.measure&&(!Array.isArray(b.measure.ids)||b.measure.ids.length>2||b.measure.ids.some(v=>!ids.has(v)&&v!==-1&&v!==-2&&!(Number.isInteger(v)&&v<-2&&b.items.some(t=>t.kind==='join'&&t.id===gbPartOwner(v))))||typeof b.measure.other!=='boolean'))bad();
 if(b.lesson)gbCheckLesson(b.lesson,b.items,bad)
}
function gbPrepare(){
 S.board??=gbDefaults(S);S.angle??=0;
 const board=S.board;
 board.names??=true;board.vertices??=false;board.tags??={};
 compiled.gb=board.items.map(item=>{
  const node={id:item.id,item,data:gbData(item),prefix:gbPath(item)};
  if(item.kind==='implicit')node.model=gbBuildImplicit(item);
  gbRefresh(node);
  return node
 });
 gbOrderBindings();gbRepairSelection();
 if(board.lesson?.id!=null&&!gbNode(board.lesson.id)?.conic?.circ)delete board.lesson;
 if(board.lesson)S.tool='lesson';
 if(!board.lesson&&S.tool==='lesson')S.tool='pan';
 if(!gbRuler()&&S.tool==='line')S.tool='pan';
 if(S.tool==='draw')notice(L('点两处或拖动绘制直线，按 Esc 取消','Tap twice or drag for a line. Esc cancels.'))
}
function gbRefresh(node){
 gbRefreshArgs(node);
 if(node.item.form&&node.problem){node.sig=node.argStamp;return}
 const {item,data:v,model}=node,kind=item.kind;
 if(kind==='join'){node.join=true;node.sig=gbJoinKeys(item).join('.')+item.segments;return}
 if(kind==='point'){
  node.sig=v.x+'/'+v.y;node.fixed={x:v.x,y:v.y};
  node.tex='('+texNum(v.x,6)+','+texNum(v.y,6)+')';return
 }
 let sig;
 if(model){model.refresh();sig=[model.sig,v.level].join('/')}
 else if(kind==='line')sig=[v.vertical,v.m,v.c].join('/');
 else sig=[v.h,v.k,v.a,v.b,v.angle].join('/');
 if(sig===node.sig)return;
 node.sig=sig;node.conic=null;node.line=null;node.clip=null;node.problem=null;node.single=null;node.circleInfo=null;
 if(model){
  const tree=sumTerm(model.num,-v.level),o=conicData(tree);
  node.tree=tree;node.tex=shortExpr(tree)+'=0';
  node.symbolic=gbCircleInfo(sumTerm(model.ast,-v.level));if(!node.symbolic?.name)node.symbolic=null;
  node.field=(x,y)=>model.fn({x,y})-v.level;
  if(o?.type==='line')node.line={k:o.slope,c:o.intercept,vertical:o.vertical};
  else if(o&&o.a>0&&finite(o.h+o.k+o.a+(o.b||0)))node.conic=gbFromConic(o);
  gbDegenerate(node)
 }else if(kind==='line'){
  node.line={vertical:v.vertical,k:v.m,c:v.c};
  node.tex=gbLineTex(node.line);
  node.tree=v.vertical?sumTerm('x',-v.c):['-','y',sumTerm(mulTerm(v.m,'x'),v.c)]
 }else{
  const o=node.conic=gbConic(kind,v.h,v.k,v.a,v.b,v.angle||0);
  node.tex=o.tex;node.field=o.field;node.tree=o.tree;
  if(!o.circ&&!o.par){
   if(v.a!==v.b)v.majorB=v.b>v.a;
   v.ecc=ellipseE(v.a,v.b,o.hyp)
  }
 }
}
function gbRepairSelection(){
 const b=S.board,nodes=compiled.gb;
 const shape=nodes.filter(n=>!n.fixed&&!n.join&&!n.line&&n.item.kind!=='line'),line=nodes.filter(n=>n.line||n.item.kind==='line');
 function pick(name,group){
  const prev=group.find(n=>n.id===b[name]);
  const q=prev&&gbVisible(prev.item)?prev:group.find(n=>gbVisible(n.item))||prev||group[0];
  b[name]=q?.id??null
 }
 if(gbCurrent()?.model&&gbVisible(gbCurrent().item)){
  if(gbCurrent().line){b.line=b.selected;if(S.tool==='shift')S.tool='pan'}
  else b.curve=b.selected
 }
 pick('curve',shape);pick('line',line);
 if(!gbNode(b.selected))b.selected=b.curve??b.line??nodes[0]?.id??null
}
function gbNextColor(){
 return colors.find(c=>!S.board.items.some(v=>v.color===c))||colors[(S.board.next-1)%colors.length]
}
function gbInsert(data,style={},focus=true){
 const b=S.board;
 if(b.items.length>=48)throw Error(L('当前画板已有 48 个对象','This board already contains 48 objects'));
 const id=b.next++,it={...gbStyle(id,data.kind,gbNextColor()),...style,...data};
 b.items.push(it);
 if(focus){
  b.selected=id;
  if(it.kind==='point')S.tool='pan';else if(it.kind==='line'){S.showLine=true;b.line=id;S.tool='line'}else{b.curve=id;S.tool='shift'}
 }
 return it
}
function gbAssignLine(node,l,ends){
 const v=node.data;
 v.vertical=!!l.vertical;v.m=v.vertical?0:l.k;v.c=l.c;
 if(ends)node.item.ends=ends.map(({x,y})=>({x,y}));
 else delete node.item.ends
}
function gbSelect(id,mode,scroll=false){
 const node=gbNode(+id);if(!node)return;
 const b=S.board,isLine=!!node.line||node.item.kind==='line';
 stopMotion();clearSnap();closeMotionTag();closeMenu();delete extra.gbStart;delete extra.gbPin;
 delete extra.gbPlotPoint;delete extra.gbNamePick;delete extra.gbBind;
 b.selected=node.id;if(node.join){b.curve=node.item.curveId;b.line=node.item.lineId}
 else if(!node.fixed)b[isLine?'line':'curve']=node.id;
 extra.gbPicked=node.id;
 S.tool=mode||(node.join||node.fixed||node.item.binding||gbLocked(node.item)||!gbVisible(node.item)||node.line&&node.model?'pan':isLine?'line':'shift');
 S.geometryPart=isLine?'line':'shape';
 paintPanel();
 // Make the new handles hit-testable before the next pointer event.
 if(frame)cancelAnimationFrame(frame);
 redraw();persist();
 if(scroll)revealPanel('gbInspector')
}
function gbControlChange(key){
 if(!gbEnabled()||!compiled.gb)return;
 delete extra.gbPin;
 const n=compiled.gb.find(n=>key.startsWith(gbItemPath(n.item))||(!n.prefix&&(n.id===2?['m','c','vertical'].includes(key):['a','b','ecc','h','k','angle'].includes(key))));
 if(!n)return;
 const k=key.slice(n.prefix.length),v=n.data;
 if(n.item.kind==='line'&&['vertical','c','m'].includes(k)){
  delete n.item.tangentTo;
  if(n.item.pins&&k!=='c')gbRotatePinned(n);
  else{delete n.item.ends;delete n.item.pins}
 }
 if(k==='ecc'&&n.prefix&&n.conic){
  const e=v.ecc;
  if(n.conic.hyp)v.b=v.a*Math.sqrt(e*e-1);
  else if(v.majorB)v.a=v.b*Math.sqrt(1-e*e);
  else v.b=v.a*Math.sqrt(1-e*e)
 }
 gbRefresh(n)
}
