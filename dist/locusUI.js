'use strict';
function locusPanelTools(){
 const shift=S.type==='polar'?smartGroup(L('极点位置','Pole position'),pair(num('poleX','h'),num('poleY','k'))+button('poleReset','locate-fixed',L('移回原点','Move pole to origin'),'tiny-action'),false,'','(h, k)'):'';
 const lines=(S.lines||[]).map((l,i)=>'<div class="loc-line"><button data-act="lineEdit:'+i+'" title="'+L('编辑辅助线','Edit guide line')+'"><i style="background:'+l.color+'"></i>'+K(l.vertical?'x='+texNum(l.c):'y='+lineTex(l.k,l.c))+'</button>'+ib('removeLine:'+i,'x',L('删除辅助线','Remove guide line'))+'</div>').join('');
 return '<div class="loc-tools">'+row(button('locusList','scan',L('特殊点','Key points'),'tiny-action')+button('tool:line','line',L('画辅助线','Draw line'),'tiny-action')+referenceButton(),'smart-links')+lines+'</div><div id="locPinSlot"></div>'+shift
}
// Preserve the actual positions of endpoints and radius grips. On small
// screens, a floating view button may otherwise consume the intended tap.
function avoidLocusHandles(){
 if(drag?.moved)return;
 for(const name of ['topright','corner']){
  const el=$(name);
  let shift=false;
  if(W<=760&&handles.length){
   const top=el.offsetTop-12,bot=top+el.offsetHeight+24;
   const covers=v=>v.py>top&&v.py<bot;
   const right=handles.filter(v=>v.px>W-63&&covers(v)).length;
   const left=handles.filter(v=>v.px<63&&covers(v)).length;
   shift=right>left
  }
  el.classList.toggle('avoid-grip',shift)
 }
}
function locusToolbar(imp){
 const name={xy:'直角网格',polar:'极坐标网格',both:'双网格'}[S.coordGrid];
 const tip='切换直角网格、极坐标网格、叠加显示',t=S.tool;
 const item=(k,i,label,help)=>tool('tool:'+k,i,label,t===k,help);
 const content=item('pan','hand','移动')+item('pick','point','取点')+
  (!S.frozen?item('adjust','adjust',L('调曲线','Adjust'),L('拖动彩色点调形，拖动曲线平移','Drag handles to reshape or drag the curve to translate')):'')+
  item('line','line',L('直线','Line'),L('点两处画辅助线，拖端点可相切','Choose two points, then drag a handle for tangency'))+
  item('tangent','tangent','切线')+rule+tool('cycleGrid','radar',name||'网格',S.coordGrid==='both',tip)+
  (!imp?tool('toggleInset','chart-spline','对照图',S.inset&&t!=='adjust'&&t!=='line','对照参数与坐标变化'):'')+rulerTool()+snapTool();
 setToolbar('<div class="toolbar loc-bar">'+content+'</div>')
}
function locusTitle(q){
 if(!q)return '';
 const all=[q.label];
 const append=k=>{const s=locusLabel(k);if(q.kinds?.has(k)&&!all.includes(s))all.push(s)};
 if(q.kinds?.has('seam'))append('seam');else{append('start');append('finish')}
 if(q.kind!=='self'&&q.kind!=='tangent')append('cross');
 if(q.kind==='tangent'){append('axisX');append('axisY')}
 if(!q.onCurve)append('polePoint');
 return all.slice(0,2).filter(Boolean).join(' · ')
}
function locusInspectCard(q){
 if(!q)return '';
 const t=q.times?.length>1?'<div class="loc-branches"><span>'+L('同一点的参数','Same point at')+'</span>'+q.times.slice(0,8).map((p,i)=>'<button data-act="locBranch:'+i+'">'+(S.type==='polar'?'θ':'t')+' = '+(S.type==='polar'?K(radTex(p.t)):pretty(p.t,4))+'</button>').join('')+'</div>':'';
 const on=q.onCurve?'':'<p>'+L('这是定位点，曲线上的 P 保持不变。','This is a reference point. P stays on the curve.')+'</p>';
 return '<div class="loc-read"><div class="between"><b>'+esc(locusTitle(q))+'</b>'+ib('clearLocPin','x',L('取消定位','Unpin'),'island-small',15)+'</div><div class="loc-value">'+pointReading(q,6)+'</div>'+on+t+'</div>'
}
function pinLocus(q,mirror){
 if(!q)return;
 if(q.onCurve!==false){
  if(S.type==='implicit')S.pick={x:q.x,y:q.y,level:S.level};
  else if(finite(q.t)){
   S.t=clamp(q.t,S.t0,S.t1);S.onMirror=!!(mirror??q.mirror);
   updateRanges()
  }
 }
 if(q.kinds)S.locPin={x:q.x,y:q.y};else delete S.locPin;
 requestDraw()
}
function currentLocPin(){
 const pt=S.locPin;
 return pt?locusLandmarks().find(v=>locDist(v,pt)<1e-6):null
}
actions.clearLocPin=()=>{delete S.locPin;clearSnap();hover=null;requestDraw();persist()};
actions.poleReset=()=>{if(S.frozen)return toast(L('请先解锁曲线','Unlock the curve first'));saveUndo();S.poleX=S.poleY=0;delete S.locPin;render()};
actions.locusList=()=>{
 const pts=locusLandmarks();
 const li=pts.map((p,i)=>'<button data-act="locusLocate:'+i+'"><span>'+esc(locusTitle(p))+'</span><span>'+pointReading(p,5)+'</span>'+I('locate',16)+'</button>').join('');
 showDialog(L('特殊点','Key points'),'<p class="small">'+L('点选一行定位。仅列出当前范围内已识别的点，数值采样可能遗漏细小分支。','Select a row to locate a point. Sampling within the current range may miss small branches.')+'</p><div class="loc-list">'+(li||L('当前没有找到孤立的特殊点。','No isolated key points were found.'))+'</div><div class="dialog-foot">'+button('close','',L('关闭','Close'),'outline')+'</div>')
};
actions.locusLocate=i=>{
 const q=locusTimedPoint(locusLandmarks()[i]);if(!q)return;
 saveUndo();modal.close();S.tool='pick';hover=null;delete extra.lineStart;
 pinLocus(q);
 if(G.x(q.x)<26||G.y(q.y)<86||G.x(q.x)>W-26||G.y(q.y)>H-35||inInset({px:G.x(q.x),py:G.y(q.y)})){S.view.x=q.x;S.view.y=q.y}
 setSnap(q,'locate',G.x(q.x),G.y(q.y));paintPanel();requestDraw();persist()
};
actions.locBranch=i=>{
 const point=currentLocPin(),slot=point?.times[i];if(!slot)return;
 saveUndo();pinLocus({...point,...slot});persist()
};
function locusProbe(){
 const p=hover;
 cache.locusRead=null;
 if(!G||drag?.moved||anim||S.tool==='adjust'||drawingOverlay()||!prefs.coords)return;
 let selected=currentLocPin(),q=null;
 if(p&&!inInset(p)&&!modal.open){
  q=locusSnap(p,{visible:true});
  if(!q){
   const foot=locusFoot(p,mobile()?17:10);
   if(foot&&(!S.trace||foot.t<=S.t+1e-9))q={...foot,onCurve:true,kind:'curve',label:locusLabel('curve')}
  }
 }
 if(!q&&selected)q=locusTimedPoint(selected);
 if(!q)return;
 const x=G.x(q.x),y=G.y(q.y);
 if(x<0||x>W||y<0||y>H)return;
 cache.locusRead=q;
 const ink=q.kinds?'#00836b':'#2559d7';
 if(prefs.axis){
   if(abs(x-G.cx)>12)path(clamp(G.cx,0,W),y,x,y,ink+'72',1.2,[4,5]);
   if(abs(y-G.cy)>12)path(x,clamp(G.cy,0,H),x,y,ink+'72',1.2,[4,5])
 }
 circ(x,y,11,ink+'17','white',3.6);circ(x,y,11,null,ink,2);
 if(!handleAt(x,y))circ(x,y,4.5,ink,'white',1.5);
 if(!extra.snap&&prefs.labels){
   const txt=q.label+'  '+pointCanvas(q,W>500?4:3);
   if(!chip(x,y,txt,ink,x>W*.53?'nw':'ne',true))chip(x,y,q.label,ink,'n',true)
 }
}
function selectLocus(p,nearOnly=false){
 const dragging=drag?.key==='trace'&&drag.moved;
 const only=dragging||S.tool==='tangent';
 const snap=locusSnap(p,{hold:dragging,onlyCurve:only,visible:!dragging});
 if(!snap&&only&&!dragging&&locusSnap(p)?.onCurve===false){
   toast(L('请在曲线上选取切点','Choose a tangency point on the curve'));return false
 }
 const q=snap||locusFoot(p,nearOnly?18:Infinity);
 if(!q)return false;
 pinLocus(q);
 setSnap(snap,'locus',p.px,p.py);
 return true
}
function locusLines(){
 cache.locLines=[];
 for(const [i,l] of (S.lines||[]).entries()){
  straight(l.vertical?Infinity:l.k,l.c,l.color,2,[7,3]);
  const ends=drag?.index===i&&drag?.side!=null&&drag.last?drag.side?[drag.fixed,drag.last]:[drag.last,drag.fixed]:lineControls(l);
  cache.locLines.push(ends);
  if(S.tool==='line'||S.tool==='adjust')ends.forEach((q,j)=>locGrip(q,l.color,'','guide:'+i+':'+j))
 }
 if(S.tool==='line'&&extra.lineStart){
   const q=extra.lineStart;graphDot(q.x,q.y,colors[3],'A','nw',true);
   if(hover){
    const v=locusSnap(hover)||snapPosition(hover,hover,hover,'preview',{quiet:true,lines:guideLines()});
    segment(q.x,q.y,v.x,v.y,colors[3],1.7,[6,4])
   }
 }
}
function drawLocusLine(p){
 if(S.lines.length>=8){toast(L('最多保留 8 条辅助线','Up to 8 guide lines'));return}
 const snap=locusSnap(p),q=snap||locusFoot(p,8)||snapPosition(p,p,p,'guide',{lines:guideLines()});
 if(!extra.lineStart){
   extra.lineStart={x:q.x,y:q.y};
   if(snap)setSnap(snap,'guide',p.px,p.py);
   notice(L('再选一点确定直线','Choose another point for the line'));requestDraw();return
 }
 if(locDist(q,extra.lineStart)*G.u<5)return toast(L('请选两个不同的点','Choose two distinct points'));
 const line=planeLine(extra.lineStart,q);if(!line)return;
 saveUndo();S.lines.push({...line,kind:'line',color:colors[3],ends:[extra.lineStart,{x:q.x,y:q.y}]});delete extra.lineStart;delete S.locPin;
 render();notice(L('拖动直线的紫色控制点，接近切线时可吸附','Drag a purple line handle to snap to tangency'),3150)
}
function locusDrag(d,p){
 if(d.index!=null){
  const raw={x:d.base.x+p.x-d.start.x,y:d.base.y+p.y-d.start.y};
  let q=turnToTangent(d,p,raw)||snapPosition(p,d.base,raw,d.key,{lines:d.guides,points:d.stops});
  if(locDist(q,d.fixed)*G.u<9)return;
  const line=planeLine(q,d.fixed);if(!line)return;
  d.last=q;
  line.ends=(d.side?[d.fixed,q]:[q,d.fixed]).map(v=>({x:v.x,y:v.y}));
  Object.assign(S.lines[d.index],line);delete S.locPin;return
 }
 if(d.frame)return locusAdjust(d,p);
 if(d.key==='inset')traceInset(p);else selectLocus(p)
}
function locusClick(p){
 if(S.tool==='adjust'){revealPanel('inspector');return}
 if(S.tool==='line'){drawLocusLine(p);return}
 if(inInset(p)){saveUndo();traceInset(p);return}
 const prev=structuredClone(S);
 if(selectLocus(p,S.tool==='pan')){
   if(!S.locPin)flashMath('trace',p);
   undos.push(prev);if(undos.length>60)undos.shift();redos=[];historyButtons();
   if(S.tool==='pan'&&!S.exam&&!S.locPin)modelFocus(S.part);
   else if(S.exam)revealPanel('examTune')
 }
}
function locusTool(t){
 if(!isLocus())return defaultTool(t);
 if(t==='adjust'&&S.frozen)return toast(L('请先解锁曲线','Unlock the curve first'));
 stopMotion();clearSnap();closeMotionTag();hover=null;delete extra.lineStart;
 S.tool=t;S.tangent=t==='tangent';
 if(t==='adjust')notice(L('拖动彩色点调形或拖动曲线平移。按住 Alt 暂停吸附。','Drag handles to reshape or the curve to translate. Alt bypasses snapping.'),3500);
 if(t==='line')notice(L('点选两个位置画辅助线','Choose two points for a guide line'));
 paintPanel();requestDraw();persist()
}
