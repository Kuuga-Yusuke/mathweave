'use strict';
function gbToolbar(){
 const b=S.board,visible=S.showLine!==false;
 const tools=[
  tool('tool:pan','hand','移动',S.tool==='pan'),
  tool('tool:draw','pencil-line',L('画直线','Draw line'),S.tool==='draw'),
  tool('tool:line','line','调直线',S.tool==='line'),
  tool('tool:tangent','tangent','作切线',S.tool==='tangent'),
  tool('geoShift','adjust','调曲线',S.tool==='shift'),
  tool('gbMeasure','gbProtractor',L('量角器','Protractor'),!!b.measure),
  rule,tool('gbStyle','sliders-horizontal',L('绘图调整','Style')),
  tool('geoVisibility',visible?'eye-off':'eye',visible?'隐藏直线':'显示直线'),snapTool()
 ];
 setToolbar('<div class="toolbar gb-bar'+(W<980||english&&W<1120?' compact':'')+(W<620?' mini':'')+(W<445?' smallest':'')+'">'+tools.join('')+'</div>')
}
function gbChoice(name,label,checked){
 return '<label class="check">'+label+'<input type="checkbox" data-gb-display="'+name+'" '+(checked?'checked':'')+'></label>'
}
function gbStyleBox(anchor){
 const node=gbCurrent(),v=node?.item,b=S.board;
 let body='';
 if(v&&!b.lesson){
  const buttons=colors.concat('#26374d').map(color=>`<button class="gb-color ${color===v.color?'on':''}" data-act="gbColor:${color}" style="--series:${color}" aria-label="${color}">${color===v.color?I('check',16):''}</button>`).join('');
  const names=[L('实线','Solid'),L('虚线','Dashed'),L('点线','Dotted'),L('点划线','Dash-dot')];
  const dash=gbStyleNames.map((key,i)=>`<button title="${names[i]}" aria-label="${names[i]}" data-act="gbDash:${key}" class="${v.dash===key?'active':''}"><svg viewBox="0 0 46 18"><path d="M3 9H43" stroke="${v.color}" stroke-width="2.7" stroke-linecap="round" stroke-dasharray="${gbPatternDash(key).join(' ')}"/></svg></button>`).join('');
  body=`<div class="gb-style-head"><select id="gbChoose" aria-label="${L('图形','Object')}">${compiled.gb.map(n=>'<option value="'+n.id+'" '+(node===n?'selected':'')+'>'+gbName(n)+'</option>').join('')}</select>
  <input type="color" id="gbCustom" value="${v.color}" title="${L('自定义颜色','Custom colour')}" aria-label="${L('自定义颜色','Custom colour')}"></div>
  <div class="gb-palette">${buttons}</div><div ${node.fixed?'hidden':''} class="gb-dashes">${dash}</div>
  <label ${node.fixed?'hidden':''} class="gb-width">${L('线宽','Width')}<input type="range" min="1" max="8" step=".2" id="gbWeight" value="${v.width}"><output id="gbWeightValue">${v.width}</output></label><hr>`
 }
 body+='<div class="gb-filters">'+[
  ['names',L('显示点名','Point names')],['vertices',L('顶点坐标','Vertex coordinates')],['coords',L('全部交点坐标','Intersection coordinates')],['special',L('特殊点坐标','Key point coordinates')],['centers',L('圆心与中心坐标','Centres')],
  ['foci',L('焦点坐标','Focus coordinates')],['equations',L('图形方程','Equations on graph')],
  ['chordLabels',L('显示弦长','Chord length')],['angleLabels',L('角度标记','Angle marks')],['weak',L('轻吸附到曲线与直线','Gentle snap to curves and lines')]
 ].map(([key,title])=>gbChoice(key,title,b[key])).join('')+'</div>';
 menu(anchor,'<div class="gb-style">'+body+'</div>');
 if(!popup.hidden){
  for(const el of $$('[data-gb-display]',popup))el.onchange=()=>{
   saveUndo();b[el.dataset.gbDisplay]=el.checked;
   if(el.dataset.gbDisplay==='equations'){
    for(const v of b.items)if(v.kind==='join')delete v.equations;
    for(const control of $$('[data-link-equations]'))control.checked=el.checked
   }
   if(el.checked&&['centers','foci'].includes(el.dataset.gbDisplay)){
    b.special=true;popup.querySelector('[data-gb-display="special"]').checked=true
   }
   if(el.dataset.gbDisplay==='coords'){
    const check=$('controls').querySelector('[data-check="board.coords"]');if(check)check.checked=b.coords
   }
   requestDraw();persist()
  };
  if(!v||b.lesson)return;
  $('gbChoose').onchange=e=>{gbSelect(+e.target.value);gbOpenStyle()};
  for(const [id,key] of [['gbCustom','color'],['gbWeight','width']]){
   const el=$(id);
   el.oninput=()=>{
    if(!el.changed){saveUndo();el.changed=true}
    v[key]=key==='color'?el.value:+el.value;
    if(key==='width')$('gbWeightValue').textContent=el.value;
    const row=document.querySelector('[data-gb-row="'+v.id+'"]');row?.style.setProperty('--series',v.color);
    requestDraw();persist()
   };
   el.onchange=()=>{el.changed=false;paintPanel();requestDraw();if(key==='color')gbOpenStyle()}
  }
 }
}
function gbOpenStyle(){closeMenu();if(!S.board.lesson)gbToolbar();gbStyleBox($('tools').querySelector('[data-act="gbStyle"]'))}
function gbPatternDash(key){return {solid:[],dashed:[9,6],dotted:[1,6],dashdot:[10,5,1,5]}[key]||[]}
function gbStyleChange(key,value){
 const v=gbCurrent()?.item;if(!v)return;
 saveUndo();v[key]=value;paintPanel();requestDraw();persist();gbOpenStyle()
}
function gbGoto(p,label){
 if(!p||!finite(p.x+p.y)||Math.max(abs(p.x),abs(p.y))>1e7)return;
 S.view.x=p.x;S.view.y=p.y;
 extra.gbPin={x:p.x,y:p.y,label,cross:!!p.name};hover=null;delete extra.geoTap;clearFloat();closeMotionTag();requestDraw();persist()
}
function gbLocate(key){
 const p=gbPairFor(gbShape(),gbRuler());if(!p)return;
 if(key==='mid')gbGoto(p.mid,L('弦中点 M','Chord midpoint M'));
 else if(p.arcs)gbGoto(p.arcs[key],p.arcs[key].label)
}
function gbClear(){
 saveUndo();
 S.board={...gbDefaults(S),items:[],selected:null,curve:null,line:null};
 S.showLine=true;S.tool='pan';S.custom=true;render(true);
 toast(L('画板已清空，可撤销恢复','Board cleared. Undo to restore.'))
}
function gbDelete(id){
 const b=S.board;saveUndo();
 const removed=new Set([+id]);
 for(const t of b.items)if(t.kind==='join'&&gbJoinKeys(t).includes(+id))removed.add(t.id);
 b.items=b.items.filter(q=>!removed.has(q.id));
 for(const k of removed)gbPurgeTags(k);
 for(const v of b.items){
  if(gbInputIds(v).some(k=>removed.has(k)))delete v.binding;
  if(v.clipTo===+id)delete v.clipTo;
  if(v.tangentTo===+id)delete v.tangentTo;
  if(v.pins?.includes(+id))gbSetPins(v,v.pins.map(k=>k===+id?null:k))
 }
 if(b.measure?.ids.some(k=>removed.has(gbPartOwner(k))))delete b.measure;
 if(removed.has(b.selected))S.tool='pan';
 render()
}
function gbDeleteKey(e){
 if(e.key!=='Delete'||e.repeat||e.ctrlKey||e.altKey||e.metaKey||drag||!gbEnabled()||S.board.lesson||
    drawingOverlay()||!popup.hidden||e.target.closest('input,textarea,select,[contenteditable]'))return;
 if(e.target===canvas)canvas.classList.add('after-geometry-delete');
 const n=gbCurrent();if(!n||extra.gbPicked!==n.id||!gbVisible(n.item))return;
 e.preventDefault();
 if(gbLocked(n.item))return toast(L('请先解锁图形','Unlock this object first'));
 // Delete changes :focus-visible even if the selection came from a click.
 // Keep the focus for canvas navigation and restore its ring on the next key.
 gbDelete(n.id);toast(L('已删除图形，可撤销恢复','Object deleted. Undo to restore.'))
}
canvas.addEventListener('blur',()=>canvas.classList.remove('after-geometry-delete'));
canvas.addEventListener('keydown',e=>{if(e.key!=='Delete')canvas.classList.remove('after-geometry-delete')});
function gbLock(id){
 const q=gbItem(+id);if(!q)return;
 saveUndo();
 if(q.id===1&&!q.local)S.geoLock=!S.geoLock;else q.locked=!q.locked;
 if(gbLocked(q)&&q.id===S.board.selected)S.tool='pan';
 render()
}
function gbEye(id){
 const v=gbItem(+id);if(!v)return;
 saveUndo();
 const show=!gbVisible(v);
 if(show)for(const t of S.board.items)if(t.triangle&&t.curveId===v.id)t.keepCurve=true;
 v.hidden=!show;
 if(show&&(['line','join'].includes(v.kind)||gbNode(v.id)?.line))S.showLine=true;
 if(!show&&v.id===S.board.selected)S.tool='pan';
 render()
}
function gbClip(id){
 const n=gbRuler();if(!n||!n.line)return;
 saveUndo();
 if(+id)n.item.clipTo=+id;else delete n.item.clipTo;
 render()
}
function gbPlot(){
 const n=gbCurrent();if(!n?.tree)return;
 const v=n.item,raw=n.model?v.raw:safeFormula(n.tree,'xy');
 if(!raw)return toast(L('公式过长，无法转换','Equation too long to convert'));
 const state=n.model?{p:v.p,tune:v.tune,level:v.level}:{level:0};
 gotoPlane('implicit',{...state,raw,view:{...S.view}})
}
function gbImport(){
 if(S.type!=='implicit')return;
 refreshModels();
 const data=structuredClone({kind:'implicit',raw:S.raw,p:S.p,tune:S.tune,level:S.level,focus:true});
 const numeric=conicData(sumTerm(compiled.model.num,-S.level)),view={...S.view};
 const figure=!compiled.model.letters.length&&numeric?gbStandard(numeric):data;
 const lines=(S.lines||[]).map(l=>[gbLineData(l,l.ends),{color:l.color}]);
 const ref=S.reference?.type==='implicit'?structuredClone(S.reference):null;
 const fresh=!gbEnabled(saved.geo||{})||!saved.geo?.board;
 const prev=fresh?0:saved.geo.board.items.length;
 if(prev+1+lines.length+Number(!!ref)>48)return toast(L('请先在解析几何画板中腾出空间','Make room on the geometry board first'));
 openModule('geo',fresh?0:undefined);saveUndo();
 if(fresh){S.board={...gbDefaults(S),items:[]};S.custom=true}
 S.view=view;
 if(ref)gbInsert({kind:'implicit',raw:ref.raw,p:ref.p||{},tune:ref.tune||{},level:ref.level||0,focus:true},{dash:'dashed'},false);
 for(const [l,style] of lines)gbInsert(l,style);
 gbInsert(figure);
 if(lines.length)S.showLine=true;
 render(true)
}
Object.assign(actions,{
 gbStyle:(a,b,el)=>gbStyleBox(el),gbColor:v=>gbStyleChange('color',v),gbDash:v=>gbStyleChange('dash',v),
 gbPlot,gbImport,gbLocate,gbClip,gbCross:i=>{const q=cache.gb.cross[i];if(q)gbGoto(q,q.label)},
 gbPick:id=>gbSelect(id,undefined,true),gbClear,gbDelete,gbLock,gbEye
});
document.addEventListener('change',ev=>{
 if(!gbEnabled()||!S.board)return;
 const el=ev.target;
 if(el.id==='gbForm')gbSwitchForm(el.value);
 if(el.dataset.gbPair){
  S.board[el.dataset.gbPair]=+el.value;
  delete extra.gbPin;requestDraw();persist()
 }
})
// These switches affect canvas annotations only. Measurements,
// snap targets and the user's more detailed choices stay intact.
function gbLabelsBar(){
 const b=S.board,el=$('bottom');
 const labels=[
  ['names','tag',L('点名','Names')],
  ['coords','cross',L('交点坐标','Intersections')],
  ['special','point',L('特殊点坐标','Key points')],
  ...(!b.lesson?[['vertices','triangle',L('顶点坐标','Vertices')]]:[]),
  ['chordLabels','line',L('弦长','Chord')],
  ['angleLabels','gbProtractor',L('角度','Angles')]
 ];
 const buttons=labels.map(([key,icon,label])=>{
  const hint=(b[key]?L('隐藏','Hide '):L('显示','Show '))+label;
  const short=W<520?({coords:L('交点','Cross'),special:L('特殊点','Key pts'),vertices:L('顶点','Tips')})[key]:null;
  return `<button data-act="gbLabel:${key}" aria-pressed="${b[key]}" title="${esc(hint)}" aria-label="${esc(hint)}">${I(icon,15)}<span>${short||label}</span></button>`
 }).join('');
 const html='<div class="gb-labels'+(W<850?' short':'')+(W<540?' narrow':'')+'">'+buttons+'</div>';
 if(!el.children.length||el._last!==html){el.innerHTML=html;el._last=html}
 const width=el.offsetWidth;
 occupied.push([W/2-width/2-8,H-65,W/2+width/2+8,H])
}
actions.gbLabel=key=>{
 const b=S.board;saveUndo();b[key]=!b[key];
 const input=$('controls').querySelector('[data-check="board.'+key+'"]');
 if(input)input.checked=b[key];
 requestDraw();persist()
};
function gbFit(onlyOut=false){
 const scene=cache.gb;if(!scene)return;
 const pts=[];
 for(const n of scene.nodes){
  const o=n.conic;
  if(o?.closed){
   const w=Math.hypot(o.a*o.c,o.b*o.s),h=Math.hypot(o.a*o.s,o.b*o.c);
   pts.push({x:o.h-w,y:o.k-h},{x:o.h+w,y:o.k+h})
  }else if(o){
   const size=o.par?o.a*3:Math.max(o.a*1.5,o.b);
   pts.push(o.toWorld(o.par?0:-size,-size),o.toWorld(size,size),o.toWorld(o.par?0:-size,size),o.toWorld(size,-size))
  }else if(n.line){
   if(n.clip?.length)pts.push(...n.clip);
   else if(n.item.ends)pts.push(...n.item.ends);
   else pts.push(gbLineFrame(n.line).p)
  }else if(n.segs)for(const [a] of n.segs)pts.push({x:G.X(a[0]),y:G.Y(a[1])})
 }
 for(const node of compiled.gb)if((node.single||node.fixed)&&gbVisible(node.item))pts.push(node.single||node.fixed);
 if(!pts.length)return resetView();
 if(scene.nodes.every(n=>n.line))pts.push(...scene.cross);
 let l=Infinity,r=-l,b=l,t=r;
 for(const p of pts){
  if(!locFinite(p))continue;
  l=Math.min(l,p.x);r=Math.max(r,p.x);b=Math.min(b,p.y);t=Math.max(t,p.y)
 }
 if(!finite(l+r+b+t))return;
 const u=Math.min(Math.max(W*.54,W-132)/(r-l),Math.max(H*.4,H-195)/(t-b));
 S.view.x=clamp((l+r)/2,-1e7,1e7);S.view.y=clamp((b+t)/2,-1e7,1e7);
 if(finite(u))S.view.z=clamp(u*S.view.z/G.u,.003,onlyOut?S.view.z:4000);
 delete extra.gbPin;delete extra.geoTap;hover=null;closeMotionTag();clearSnap();requestDraw();persist()
}
actions.gbFit=gbFit;
