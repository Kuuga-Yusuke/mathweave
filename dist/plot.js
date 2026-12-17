'use strict';
const plotNames='fghpqrstuv';
const analysisLabels={cross:'交点',root:'零点',peak:'极值',yaxis:'纵截距',none:'分析'};
function curveIndex(i){return plotNames[i]||'F_'+(i+1)}
function curveEnv(c){return {...(c.local||S.p),...(c.locked?c.fixed:{})}}
function actualRaw(c){return c.raw}
function prepPlot(){
  if(!S.curves[S.selected])S.selected=0;
  if(!S.lines[S.selectedLine])delete S.selectedLine;
  compiled.curves=S.curves.map((c,i)=>{
    const math=compile(actualRaw(c),'x'+params),newVars=new Set(math.used.filter(k=>k!=='x'&&!Object.hasOwn(S.p,k)));
    const path='curves.'+i;
    let model=buildModel(math.ast,{path:path+'.tune',axes:'x',owner:c,paramPath:c.local?path+'.local':'p',defaultLog:newVars,fixed:c.locked?c.fixed:null,key:path+'.raw'});
    if(c.locked)for(const k of model.letters)if(!finite(c.fixed[k]))c.fixed[k]=model.env[k];
    let env=Object.create(c.locked?c.fixed:model.env);
    const obj={i,c,model,used:math.used};
    function update(){
      if(model.refresh()||!obj.evalAt){
        describeCurve(obj.fn,model.num);
        obj.ast=model.ast;obj.tex=model.tex;obj.evalAt=compileTree(model.ast,'x'+params).evalAt
      }
    }
    const initial=c.initial||currentQuestion()?.setup?.p||examples.plot[S.index].data.p||{};
    const ref=Object.fromEntries(model.letters.map(k=>[k,initial[k]??(model.roles.base?.letter===k?2:1)]));
    obj.reference=describeCurve(x=>{ref.x=x;return math.evalAt(ref)},swapSymbols(math.ast,ref));
    obj.update=update;obj.fn=x=>{env.x=x;return obj.evalAt(env)};update();
    return obj
  });
  compiled.models=compiled.curves.map(v=>v.model);
  compiled.used=[...new Set(compiled.curves.filter(o=>!o.c.local).flatMap(o=>o.model.letters))].sort()
}
function userParams(){return Object.fromEntries(compiled.used.map(k=>[k,S.p[k]]))}
function saveCurve(key,raw){
  delete S.selectedLine;
  if(key==='new'){
    const c={raw,color:colors.find(color=>!S.curves.some(o=>o.color===color))||colors[S.curves.length%colors.length]};
    S.selected=S.curves.push(c)-1
  }else{
    S.selected=+key.split('.')[1];
    const c=S.curves[S.selected];delete c.tune;delete c.local;delete c.values;set(key,raw)
  }
  const c=S.curves[S.selected],symbols=compile(c.raw,'x'+params).used.filter(k=>k!=='x');
  if(!S.exam&&symbols.length&&compiled.curves.some(o=>o.i!==S.selected&&o.model.letters.some(k=>symbols.includes(k))))c.local={...S.p};
  if(symbols.length)c.initial=Object.fromEntries(symbols.filter(k=>finite(S.p[k])).map(k=>[k,S.p[k]]));else delete c.initial;

}
function waveInfo(o){
  const m=o?.model;
  return m?.kind==='wave'&&['sin','cos'].includes(m.wave)&&['amp','freq','phase','bias'].every(k=>m.roles[k])?m:null
}
function curveFormula({c,i,model:m,tex}){
  const numeric=c.locked||m.changed()||S.tool==='adjust'&&S.selected===i||
    anim&&m.all.some(d=>d.loc===anim.key)||m.letters.length&&(extra.showValues||S.numeric||c.values);
  return numeric?m.numTex:tex
}
function curveCard(o){
  const {i,c,model:m}=o;
  const name=curveIndex(i),curr=S.selected===i&&S.selectedLine==null;
  const action=c.locked||c.hidden?L('选中 ','Select '):L('在图中调整 ','Adjust on graph · ');
  return `<div class="eq-line"><div data-act="selectCurve:${i}" style="--series:${c.color}" class="equation curve-card ${m.kind==='piece'&&piecesSource(c.raw)?'has-cases':''} ${c.hidden?'off':''} ${curr?'current':''} ${curr&&S.tool==='adjust'?'adjusting':''}">
    <span class="swatch" style="--color:${c.color}" aria-hidden="true">${I('wave',17)}</span>
    <button class="math-btn" id="eq${i}" title="${action+name}(x)" aria-pressed="${curr}" aria-controls="plotParams graph">${K(name+'(x)='+curveFormula(o))}</button>
    ${ib('edit:curves.'+i+'.raw','square-pen',L('编辑表达式 ','Edit expression ')+name+'(x)','',16)}
    ${ib('lock:'+i,c.locked?'lock-keyhole':'lock-keyhole-open',c.locked?'解锁函数':'锁定函数，保持当前形状',c.locked?'blue':'',16)}
    ${ib('eye:'+i,c.hidden?'eye-off':'eye',c.hidden?'显示曲线':'隐藏曲线','',18)}
    ${ib('curve:'+i,'ellipsis','更多操作','',18)}</div></div>`
}
function plotParamPanel(){
  if(checkmarkReady()&&S.tool!=='adjust')return checkmarkPanel();
  const j=S.selectedLine,l=S.lines[j],o=compiled.curves[S.selected];
  if(l){
    const p='lines.'+j+'.',t=l.kind==='tangent';
    return smartHeader(t?'切线':l.vertical?'竖直线':'辅助直线',l.color,ib('lineEdit:'+j,'square-pen','精确编辑直线'))+
      '<div class="sliders">'+(t?slider(p+'x','x',-5,5,.01,'切点横坐标'):l.vertical?slider(p+'c','c',-5,5,.05,'直线横坐标'):slider(p+'k','k',-5,5,.05,'斜率')+slider(p+'c','b',-5,5,.05,'纵截距'))+'</div>'
  }
  if(!o)return '<div class="small">添加一条函数，即可调节参数。</div>';
  const {c,i,model:m}=o;
  const siblings=compiled.curves.filter(v=>v!==o&&!v.c.locked&&!v.c.local&&m.letters.some(k=>v.model.letters.includes(k)));
  const head=smartHeader(m.title,c.color,c.locked?ib('lock:'+i,'lock-keyhole','解锁函数','blue'):ib('ghost:'+i,'layers-2',c.ghost?'隐藏原图':'用虚线对照原图',c.ghost?'active':'',16)+ib('resetParams','rotate-ccw','重置所选曲线的参数','',17),curveIndex(i));
  if(c.locked){
    let shared=m.fields.filter(d=>d.letter&&!c.local);
    return head+result('曲线已固定。'+(shared.length?'下方字母值仅在解锁后生效。':'解锁后可调整形状。'))+(shared.length?smartGroup('解锁后的参数','<div class="sliders">'+shared.map(smartSlider).join('')+'</div>',true):'')
  }
  let sharing=c.local||siblings.length?row(button('separate:'+i,c.local?'unlink':'link-2',c.local?'独立调节 · 恢复同名联动':'同名字母联动 · 改为独立','smart-link','','15')):'';
  const locknote=c.hidden?'<span class="small">这条曲线已隐藏。</span>':'';
  return head+locknote+sharing+smartFields(m)+
   '<div id="modelTip" class="math-tip" hidden></div>'+row(button('intoParam','route','化为参数方程','tiny-action')+button('polarView','radar','极坐标表示','tiny-action'),'smart-links')
}
function plotPanel(){
  let items=S.lines.map((l,i)=>`<div class="equation ${S.selectedLine===i?'current':''}" style="--series:${l.color}"><button class="swatch" data-act="selectLine:${i}" title="选中辅助线" style="--color:${l.color}">${I(l.kind==='tangent'?'tangent':'line',16)}</button><button class="math-btn" id="line${i}" data-act="lineEdit:${i}"></button>${ib('removeLine:'+i,'x','删除辅助线')}</div>`).join('');
  const sel=S.curves[S.selected];
  const direction=S.tool==='adjust'?seg('dragAxis',{free:L('自由拖动','Free drag'),x:L('仅水平','Horizontal'),y:L('仅竖直','Vertical')},S.dragAxis||'free','drag-axis'):'';
  return '<div class="equations">'+compiled.curves.map(curveCard).join('')+items+'</div>'+
    row(button('new','plus','添加表达式','add')+quickRecentButton()+button('pieceNew','braces',L('分段','Cases'),'outline new-pieces',L('添加分段函数','Add piecewise function'),16)+ib(sel&&!sel.locked?'edit:curves.'+S.selected+'.raw':'new','keyboard','打开数学键盘','key-btn outline',20))+
    checkmarkOptions()+direction+'<div id="plotParams" class="smart-block">'+plotParamPanel()+'</div>'+
    (S.marks.length?section('标记点',button('clearMarks','trash-2','清除'))+points(S.marks,'markAt'):'')
}
function focusPlot(i,aux=false,scroll=true){
  if(!Number.isInteger(i)||!(aux?S.lines:S.curves)[i])return;
  stopMotion();clearFloat();extra.pinned=null;
  if(aux){S.selectedLine=i;if(S.tool==='adjust')S.tool='pan'}
  else{S.selected=i;delete S.selectedLine;if(S.curves[i].locked&&S.tool==='adjust')S.tool='pan'}
  paintPanel();requestDraw();persist();
  if(scroll)revealPanel('plotParams')
}
function selectPlotCurve(i){
  const c=S.curves[i];if(!c||drag)return;
  const focus=document.activeElement===$('eq'+i);
  // A card selects one specific curve. Never substitute a visible neighbour.
  clearSnap();closeMenu();notice('');hover=null;delete extra.lineStart;
  S.tool=c.locked||c.hidden?'pan':'adjust';
  focusPlot(i,false,false);
  if(focus)$('eq'+i)?.focus({preventScroll:true});
  if(c.hidden||c.locked){
    closeMotionTag();
    toast(c.hidden?L('这条曲线已隐藏，点眼睛图标显示后再调整','Show this curve with the eye button to adjust it.'):L('这条曲线已锁定，解锁后可调整','Unlock this curve to adjust it.'));
  }else flashMath('select',null,{i})
}
function nearestItem(p,max=15){
  let v=closest(p,max),dist=v?Math.hypot(p.x-v.x,p.y-v.y)*G.u:max;
  for(let l of plotLines()){
    let len=(l.vertical?abs(p.x-l.c):abs(l.k*p.x+l.c-p.y)/Math.hypot(1,l.k))*G.u;
    if(len<dist){v={j:l.j};dist=len}
  }
  return v
}

function plotLines(){
  return S.lines.map((l,j)=>{
    let k=l.k,c=l.c,point=null;
    if(l.kind==='tangent'){
      const f=compiled.curves[l.i].fn,y=f(l.x);
      k=slope(f,l.x);c=y-k*l.x;point={x:l.x,y};
    }
    let txt=l.vertical?'x='+texNum(c):finite(k+c)?'y='+lineTex(k,c):'\\text{此处不可导}';
    const el=$('line'+j);if(el)syncHTML(el,K(txt));
    return {...l,k,c,point,j,txt,fn:x=>k*x+c}
  })
}
function getFeatures(shown,lines,analysis=S.analysis){
  if(analysis==='none')return [];
  let fit=[...shown,...lines.filter(l=>!l.vertical&&finite(l.k))],out=[];
  const {left,right,top,bottom}=G;
  function add(x,y,info=''){
    if(S.window&&(x<S.window[0]-1e-7||x>S.window[1]+1e-7))return;
    if(!finite(x+y)||x<left-1e-7||x>right+1e-7||y>top||y<bottom||out.some(p=>Math.hypot(p.x-x,p.y-y)*G.u<.1))return;
    out.push({x,y,info})
  }
  if(analysis==='cross'&&shown.length===2&&checkmarkReady()&&!lines.length){
    const {roots,k}=checkmarkStats();
    for(const x of roots)add(x,k)
  }else if(analysis==='cross'){
    for(const l of lines.filter(l=>l.vertical))for(const o of fit)add(l.c,o.fn(l.c));
    for(let i=0;i<fit.length;i++)for(let j=0;j<i;j++){
      let a=fit[i],b=fit[j],f=a.fn,q=b.fn;
      if(a.kind==='tangent'&&a.i===b.i)add(a.x,f(a.x));
      for(const x of verifiedRoots(x=>f(x)-q(x),left,right,anim||drag?550:1300,[...(f.edges?.(left,right)||[]),...(q.edges?.(left,right)||[])]))add(x,f(x))
    }
  }else for(const o of shown){
    let f=o.fn;
    if(analysis==='root')for(const x of verifiedRoots(f,left,right,1100,f.edges(left,right)))add(x,0);
    if(analysis==='yaxis')add(0,f(0));
    if(analysis==='peak'){
      for(const p of f.landmarks(left,right))if(p.kinds.has('high')||p.kinds.has('low'))add(p.x,p.y,p.kinds.has('high')?'极大':'极小')
    }
  }
  out.sort((a,b)=>a.x-b.x||a.y-b.y);out.forEach((p,i)=>p.name=i<26?String.fromCharCode(i+65):'P'+(i+1));return out
}
function plotTool(){
  let t=S.tool;
  setToolbar(toolbar(tool('tool:pan','hand','移动',t==='pan','平移视图，不改变函数')+tool('tool:adjust','adjust','调形',t==='adjust','拖动控制点改变函数')+rule+tool('tool:point','point','点',t==='point','点击画布标记点')+tool('tool:line','line','直线',t==='line','点击两点绘制直线')+tool('tool:tangent','tangent','切线',t==='tangent','点击曲线作切线')+rule+tool('analysis','cross',analysisLabels[S.analysis],false,'查找交点、零点、极值和截距').replace('</button>',I('chevron-down',14)+'</button>')+rulerTool()+snapTool()));
}
function plotDraw(){
  for(const o of compiled.curves)o.update();
  plotTool();
  viewport(14.6,9.25);grid();shadeWindow();
  const shown=compiled.curves.filter(o=>!o.c.hidden),lines=plotLines();
  let sig=[...Object.values(userParams()),S.view.x,S.view.y,S.view.z,W,H,S.analysis,S.lines.length,...lines.map(l=>[l.x,l.k,l.c]),...shown.map(o=>o.c.raw+o.model.sig)].join(':');
  if(cache.rootSig!==sig){cache.features=getFeatures(shown,lines);cache.rootSig=sig}
  const features=cache.features,extrema=checkmarkGuides();
  const turnAt=p=>extrema.find(q=>locDist(p,q)*G.u<.5);
  if(S.analysis==='peak'&&extrema.length)for(const p of features){
    const turn=turnAt(p);
    if(turn)p.name=turn.name
  }
  previewPreviousCurve();
  for(const o of shown)if(o.c.ghost)graphCurve(o.reference,'#889ab6',2,[7,5]);
  for(const o of shown){
    graphCurve(o.fn,o.c.color,o.i===S.selected&&S.tool==='adjust'?3.8:W<550?2.65:3.15);
    let el=$('eq'+o.i);
    if(el){
      const tx=curveFormula(o);
      if(el._tx!==tx){el._tx=tx;el.innerHTML=K(curveIndex(o.i)+'(x)='+tx);fitFormula(el)}
    }
  }
  for(const l of lines){
    if(l.vertical||finite(l.k+l.c))straight(l.vertical?Infinity:l.k,l.c,l.color,2.3,l.kind==='tangent'?[9,5]:[]);
    if(l.point&&finite(l.point.y))grabDot(l.x,l.point.y,l.color,'T','tan:'+l.j)
  }
  drawRulerGuides();
  if(S.tool==='adjust')drawAdjust(extrema);
  syncModelTip(compiled.curves[S.selected]?.model);
  const drawn=S.hideFeatures?[]:features.slice(0,60);
  // Reserve each marker before placing labels so a neighbour cannot cover it.
  if(prefs.labels)for(const p of drawn){
    const x=G.x(p.x),y=G.y(p.y);
    occupied.push([x-8,y-8,x+8,y+8])
  }
  for(const [i,p] of drawn.entries()){
    const turn=turnAt(p);
    const name=turn&&S.tickCoords===false?p.name:p.name+'  '+pointCanvas(p,4);
    const below=p.info?p.info==='极小':i%2===1;
    graphDot(p.x,p.y,'#25324b',name,below?'below':'above')
  }
  drawCheckmarkPoints(extrema,drawn);
  const readings=rulerView(extrema),axis=drag?.ruler||rulerHit(hover);
  if(S.exam==='h26-5')showParabolaFoci();
  S.marks.forEach((p,i)=>{
    graphDot(p.x,p.y,colors[2],pointCanvas(p,4),'ne',true);
    if(['point','pan'].includes(S.tool))handles.push({key:'mark:'+i,px:G.x(p.x),py:G.y(p.y),x:p.x,y:p.y})
  });
  if(extra.lineStart){const q=extra.lineStart;graphDot(q.x,q.y,colors[3],'P','nw',true);if(hover)segment(q.x,q.y,hover.x,hover.y,colors[3],1.9,[7,4])}
  if(extra.pinned&&extra.pinned.i!=null&&compiled.curves[extra.pinned.i]){
    const p=extra.pinned,y=compiled.curves[p.i].fn(p.x);
    if(!finite(y)||abs(p.y-y)>1e-6){extra.pinned=null;clearFloat()}
  }
  cache.plotRead=null;
  if(extra.pinned){
    const turn=turnAt(extra.pinned);
    if(turn)circ(G.x(turn.x),G.y(turn.y),9,null,'#088366',1.7);
    else probe(extra.pinned.x,extra.pinned.y,extra.pinned.color)
  }else if(hover&&!axis&&!drag&&S.tool!=='adjust'){
    let candidate=!anim&&plotSnap(hover,'preview',false,false);
    let snap=candidate||closest(hover,S.tool==='tangent'?60:11);
    if(candidate){
      if(!candidate.projection)cache.plotRead=candidate;
      if(candidate.projection)path(G.x(candidate.x),75,G.x(candidate.x),H-20,'#008968a6',1.5,[4,5]);
      else if(candidate.excluded)circ(G.x(candidate.x),G.y(candidate.y),8,'white',candidate.color,2.5);
      else circ(G.x(candidate.x),G.y(candidate.y),9,null,'#088366',1.7);
      if(prefs.labels){
        const slopeAt=compiled.curves[candidate.i].fn.exactSlope(candidate.x);
        snapChip(candidate,snapLabel(candidate),'#087d63',slopeAt<0?'ne':'nw')
      }
      snap=null
    }
    if(snap&&!turnAt(snap)&&!features.some(p=>abs(p.x-snap.x)*G.u<20))probe(snap.x,snap.y,snap.color);
  }
  for(const o of shown)curveName(o.fn,o.c.color,curveIndex(o.i)+'(x)',o.i);
  if(axis)setCursor(rulerInfo[axis].cursor);
  else if(hover&&!drag)setCursor(handleAt(hover.px,hover.py)?'move':S.tool==='pan'?closest(hover,10)?'pointer':'grab':'crosshair');
  let out='';
  const hiddenComparison=S.analysis==='cross'&&shown.length===1&&!lines.length&&S.curves.length>1;
  if(S.analysis!=='none'&&!hiddenComparison){
    let head=row('<h2>'+analysisLabels[S.analysis]+'</h2><span class="counter">'+(S.hideFeatures&&S.exam?'?':features.length)+'</span>');
    out=`<div class="between section-head">${head}${ib('featureEye',S.hideFeatures?'eye-off':'eye','切换标注显示')}</div>`;
    if(S.hideFeatures&&S.exam)out+=button('featureEye','eye','显示标记','light');else if(!features.length)out+='<div class="small">'+(S.analysis==='cross'&&shown.length+lines.length<2?'添加另一条曲线，或切换到零点分析。':'当前视窗内未找到孤立'+analysisLabels[S.analysis]+'。')+'</div>';
    else if(S.analysis==='peak'&&extrema.length&&S.tickCoords===false){
      out+=points(features,'locate',60,p=>{
        if(!turnAt(p))return pointReading(p,4);
        return p.info==='极大'?L('极大值','Local maximum'):L('极小值','Local minimum')
      })
    }else out+=points(features,'locate',60);
  }
  setReadout(readings+out)
}
function closest(p,max=Infinity){
  let best=null,dist=max;
  for(const o of compiled.curves){
    if(o.c.hidden)continue;
    let x=p.x;
    for(let i=0;i<5;i++){
      let y=o.fn(x),m=(o.fn(x+.0001)-o.fn(x-.0001))/.0002;
      if(!finite(m+y))break;
      const d=clamp(((p.x-x)+m*(p.y-y))/(1+m*m),-.4,.4);x+=d;if(abs(d)<1e-7)break
    }
    let y=o.fn(x),len=Math.hypot(x-p.x,y-p.y)*G.u;
    // At a crossing, respect the expression the user just chose to adjust.
    const score=len-(S.tool==='adjust'&&S.selected===o.i?2:0);
    if(len<max&&score<dist){dist=score;best={x,y,color:o.c.color,i:o.i}}
  }
  return best
}
function drawAdjust(extrema=[]){
  const o=compiled.curves[S.selected];if(!o||o.c.hidden||o.c.locked)return;
  const {c,fn,model:m}=o,w=waveInfo(o),h=m.val('dx'),v=m.val('dy');
  const L=G.left+20/G.u,R=G.right-20/G.u,lo=G.bottom+24/G.u,hi=G.top-(W<600?65:80)/G.u;
  if(w&&abs(w.val('freq'))>1e-7){
    const A=w.val('amp'),B=w.val('freq'),C=w.val('phase'),D=w.val('bias')+v;
    const peakAngle=w.wave==='cos'?0:PI/2,phaseAngle=peakAngle-PI/2;
    const period=TAU/abs(B),center=(L+R)/2;
    const place=(angle,avoid=[])=>{
      let x=h+(angle-C)/B;
      if(x<L||x>R)x+=Math.round((center-x)/period)*period;
      for(let k of [0,1,-1,2,-2,3,-3]){
        const u=x+k*period;if(u>=L&&u<=R&&avoid.every(a=>abs(a-u)*G.u>37))return u
      }
      return clamp(x,L,R)
    };
    const peak=place(peakAngle),zero=place(peakAngle+PI/2,[h,peak]),phase=place(phaseAngle,[zero,peak]);
    const py=clamp(D+A,lo,hi),zy=clamp(D,lo,hi);
    if(abs(zy-py)>1e-6)segment(peak,zy,peak,py,c.color,1.6,[4,4]);
    grabDot(peak,py,c.color,'振幅 '+pretty(abs(A)),'amp','nw');
    grabDot(zero,zy,colors[2],'频率系数 '+pretty(B),'freq','se');
    let sy=abs(zero-phase)*G.u<35||Math.hypot(phase-peak,zy-py)*G.u<35?clamp(zy-50/G.u,lo,hi):zy;
    grabDot(phase,sy,colors[3],'相位 '+pretty(C),'phase','sw');
    return
  }
  if(m.kind==='constant'&&m.roles.intercept){
    const x=L+(R-L)*.26,y=fn(x);
    if(y>=lo&&y<=hi)grabDot(x,y,c.color,m.roles.intercept.sym+' = '+pretty(m.val('intercept')),'intercept','nw');
    return
  }
  if(m.kind==='line'&&m.roles.slope&&m.roles.intercept){
    const k=m.val('slope'),x0=h,y0=m.val('intercept')+v;
    if(x0>=L&&x0<=R&&y0>=lo&&y0<=hi){
      grabDot(x0,y0,c.color,h||v?'基准点':'截距 '+pretty(y0),'intercept','nw');
      let step=Math.min(2,2.4/Math.max(abs(k),.01));
      if(x0+step>R||fn(x0+step)>hi||fn(x0+step)<lo)step*=-1;
      const x=x0+step,y=fn(x);
      segment(x0,y0,x,y0,colors[2],1.4,[5,4]);segment(x,y0,x,y,colors[2],1.4,[5,4]);
      grabDot(x,y,colors[2],'斜率 '+pretty(k),'slope','se');
      return
    }
  }
  if(characteristicHandles(o,{L,R,lo,hi}))return;
  let points=[S.view.x,h,h+1,h-1,...Array.from({length:70},(_,i)=>L+(R-L)*i/70)];
  const visible=x=>x>=L&&x<=R&&finite(fn(x))&&fn(x)<hi&&fn(x)>lo;
  // Leave the turning points and the level crossings clear of the drag handle.
  let x;
  if(o.i===0&&extrema.length){
    const avoid=extrema.concat(S.hideFeatures?[]:cache.features);
    x=[h+3,h-3,...points].find(x=>visible(x)&&avoid.every(p=>Math.hypot(x-p.x,fn(x)-p.y)*G.u>45))
  }
  x??=points.find(visible);
  if(x!==undefined)grabDot(x,fn(x),c.color,'平移曲线','moveFn')
}
function adjustDrag(d,p){
  const o=compiled.curves[S.selected];if(!o||o.c.locked)return;
  const m=o.model,before=m.signature();
  const free=d.key==='moveFn'||d.key==='slope';
  const axis=d.key==='moveFn'&&['x','y'].includes(S.dragAxis)?S.dragAxis:
    free?null:['freq','phase','logBase','logEdge'].includes(d.key)?'x':'y';
  const base=d.origin||d.base;
  const tangent=d.targets&&!p.shift&&turnToTangent(d,p,{x:base.x+p.x-d.start.x,y:base.y+p.y-d.start.y});
  const {dx,dy,hit}=tangent?{dx:tangent.x-base.x,dy:tangent.y-base.y,hit:tangent}:
    snappedShift(d,p,base,{axis,lines:d.guides||[],points:d.anchorMarks||[]});
  const round=v=>hit.planar?v:Math.round(v*10000)/10000;
  if(d.key==='moveFn'){
    m.assign('dx',!dx?d.dx:round(d.dx+dx));
    m.assign('dy',!dy?d.dy:round(d.dy+dy));
    d.moveX=m.val('dx')-d.dx;d.moveY=m.val('dy')-d.dy;
    d.axis=d.lockAxis
  }
  dragFeature(m,d,dx,dy,round);
  if(d.key==='amp')m.assign('amp',round(d.amp+dy));
  if(d.key==='phase')m.assign('phase',round(d.phase-d.freq*dx));
  if(d.key==='freq'){
    const prev=d.base.x-d.dx;
    let ratio=prev/(prev+dx);
    if(finite(ratio)&&ratio>0)m.assign('freq',round(Math.sign(d.freq)*clamp(abs(d.freq*ratio),.05,50)))
  }
  if(d.key==='intercept')m.assign('intercept',round(d.intercept+dy));
  if(d.key==='slope'){
    const x=d.base.x-d.dx+dx,y=d.base.y+dy-d.dy-d.intercept;
    if(abs(x)>.03)m.assign('slope',round(y/x))
  }
  // Keep substitutions on the edited curve, just like a slider edit.
  if(m.letters.length&&m.signature()!==before)o.c.values=true;
  updateRanges()
}
function plotDown(p){
  const h=handleAt(p.px,p.py);
  if(h?.key.startsWith('mark:')||h?.key.startsWith('tan:'))return {key:h.key,base:h};
  if(S.tool!=='adjust')return;
  if(!h){
    let near=closest(p,15);
    if(!near||S.curves[near.i].locked)return;
    if(S.selected!==near.i)focusPlot(near.i,false,false)
  }
  const m=compiled.curves[S.selected]?.model;if(!m||m.opt.fixed)return;
  const base=h||p,origin=!h?closest(p,15):h;
  const fixed=h?.key==='slope'?{x:m.val('dx'),y:m.val('intercept')+m.val('dy')}:null;
  const targets=fixed?cartesianTangencies(fixed,S.selected):null;
  const key=h?.key||(m.kind==='constant'&&m.roles.intercept&&S.dragAxis!=='x'?'intercept':'moveFn');
  return {origin,fixed,targets,guides:guideLines(S.selected),anchorMarks:S.marks,key,base,baseValue:m.val('base'),exponent:m.val('rate')*(base.x-m.val('dx'))+m.val('inner'),...Object.fromEntries(['dx','dy','amp','freq','phase','intercept','bias','rate','coef0','coef1','coef2'].map(k=>[k,m.val(k)]))}
}
function plotDrag(d,p){
  if(d.key.startsWith('mark:')){
    const index=+d.key.split(':')[1],q=plotSnap(p,d.key,true);
    if(q?.excluded)return;
    const nearest=q||closest(p,11)||snapPosition(p,p,p,d.key,{lines:guideLines()});S.marks[index]={x:nearest.x,y:nearest.y}
  }else if(d.key.startsWith('tan:')){
    const l=S.lines[+d.key.split(':')[1]],f=compiled.curves[l.i].fn;
    const x=snapAbscissa(f,p.x,d.key,p);
    if(finite(slope(f,x)))l.x=x;
    else if(extra.snap&&finite(f(x)))l.x=x;
    updateRanges()
  }else adjustDrag(d,p)
}

function addTangent(i,x){
  if(!finite(slope(compiled.curves[i].fn,x))){toast('这个位置没有可确定的有限切线斜率');return}
  saveUndo();S.lines.push({kind:'tangent',i,x,color:colors[2]});S.tool='pan';render();flashMath('tan:'+(S.lines.length-1),{px:G.x(x),py:G.y(compiled.curves[i].fn(x))});notice('拖动 T 改变切点，点击左侧切线公式可精确设置',3600)
}
function plotClick(p){
  const hit=S.tool!=='adjust'?plotSnap(p,'click'):null;
  if(hit?.excluded){toast(discontinuityText(hit));requestDraw();return}
  const near=hit||closest(p,S.tool==='tangent'?Infinity:15);
  if(handleAt(p.px,p.py)?.key.startsWith('mark:')&&S.tool==='point')return;
  if(S.tool==='line'){
    let t=near||p;
    if(!extra.lineStart){extra.lineStart={...t,rawX:p.x,rawY:p.y};notice('再点一个位置确定直线');requestDraw();return}
    let u=extra.lineStart;
    if(Math.hypot(t.x-u.x,t.y-u.y)*G.u<4){toast('请选择两个不同的位置');return}
    const vertical=abs(p.x-u.rawX)*G.u<2||abs(t.x-u.x)*G.u<2,horizontal=abs(p.y-u.rawY)*G.u<2,k=vertical||horizontal?0:(t.y-u.y)/(t.x-u.x);
    saveUndo();S.lines.push({kind:'line',vertical,k,c:vertical?(u.kinds?u.x:u.rawX):horizontal?(u.kinds?u.y:u.rawY):t.y-k*t.x,color:colors[3]});S.tool='pan';render();flashMath('select',p,{j:S.lines.length-1});return
  }
  if(S.tool==='point'){
    let v=near||p;saveUndo();S.marks.push({x:v.x,y:v.y});render();if(hit){setSnap(hit,'point',p.px,p.py);requestDraw()}return
  }
  if(S.tool==='tangent'){if(near)addTangent(near.i,near.x);else toast('请先显示一条曲线');return}
  if(S.tool==='adjust'){if(handleAt(p.px,p.py))return;if(near){focusPlot(near.i);beginTag('select',p,near);if(S.curves[near.i].locked)toast('这条曲线已锁定')}return}
  extra.pinned=null;clearFloat();
  const item=hit||nearestItem(p);
  if(item?.j!=null){focusPlot(item.j,true);beginTag('select',p,item);return}
  if(near){
    focusPlot(near.i);beginTag('select',p,near);extra.pinned=near;
    floatAt(G.x(near.x),G.y(near.y),button('tangentHere','tangent','作切线','light')+button('keepPoint','point','标记点')+ib('closeFloat','x','关闭'))
  }
  requestDraw()
}
function changeTool(t,i){
  if(t==='adjust'){
    let index=i??S.selected;if(!S.curves[index]||S.curves[index].locked||S.curves[index].hidden)index=S.curves.findIndex(c=>!c.locked&&!c.hidden);
    if(index<0){toast('请先显示并解锁一条曲线');return}
    S.selected=index;delete S.selectedLine
  }
  stopMotion();S.tool=t;render();
  if(t==='adjust'){
    const w=waveInfo(compiled.curves[S.selected]);
    notice(w?'上下拖振幅点，左右拖频率或相位点。拖动曲线可整体平移。':'拖动彩色点调形，拖动曲线平移。空白处只移动视图。',4000)
  }
  if(t==='line')notice('在画布上点两个位置绘制直线');
  if(t==='point')notice('点画布标记位置，靠近曲线会自动吸附',3300);
  if(t==='tangent')notice('点选曲线上的位置作切线')
}
function rangeDialog(k){
  const el=document.querySelector('[data-range="p.'+k+'"]');
  showDialog('参数 '+k+' 的滑块范围',pair(...['最小值','最大值','步长'].map((t,i)=>`<label class="field">${t}<input id="r${i}" value="${[el.min,el.max,el.step][i]}"></label>`))+'<p class="small" id="rangeError"></p><div class="dialog-foot">'+button('applyRange:'+k,'check','保存','primary')+'</div>',false,()=>rangeDialog(k))
}
function lineDialog(i){
  let l=S.lines[i],t=l.kind==='tangent';
  let fields=t?[['x','切点横坐标']]:l.vertical?[['c','直线 x = c']]:[['k','斜率 k'],['c','截距 c']];
  showDialog(t?'设置切点':'编辑直线',formula(plotLines()[i].txt)+'<div class="stack">'+fields.map(([k,label])=>`<label class="field">${label}<input id="l${k}" value="${fmt(l[k],9)}"></label>`).join('')+'<div id="lineError" class="danger small"></div></div><div class="dialog-foot">'+button('lineSave:'+i,'check','确认','primary')+'</div>',false,()=>lineDialog(i))
}
Object.assign(actions,{
  new(){if(S.curves.length>=10)return toast('最多同时绘制 10 条函数');editFormula('new')},
  tool(t){if(S.mod==='plot')changeTool(t);else{S.tool=t;clearFloat();requestDraw()}},
  curve(i,_,el){
    const c=S.curves[i];
    menu(el,'<div class="palette">'+colors.map(color=>`<button data-act="color:${i}:${color}" style="--color:${color}" aria-label="使用颜色 ${color}" class="${color===c.color?'on':''}"></button>`).join('')+'</div><hr>'+
    button('adjust:'+i,'adjust','在图中调整')+button('tangentAt:'+i,'tangent','指定切点')+button('copy:'+i,'copy','复制当前 LaTeX')+(compiled.curves[i].model.letters.length?button('copy:'+i+':letters','braces','复制含参式'):'')+button('table:'+i,'table-2','查看数值表')+'<hr>'+button('del:'+i,'trash-2','删除表达式','danger'))
  },
  adjust(i){selectPlotCurve(+i)},
  tangentAt(i){
    showDialog('指定切点',formula(curveIndex(i)+'(x)='+compiled.curves[i].tex)+'<label class="field">切点横坐标<input id="pointX" value="1"></label><p id="pointError" class="danger"></p><div class="dialog-foot">'+button('tangentSave:'+i,'tangent','作切线','primary')+'</div>',false,()=>actions.tangentAt(i))
  },
  tangentSave(i){
    try{let x=parseValue($('pointX').value);if(!finite(slope(compiled.curves[i].fn,x)))throw Error('该点的切线斜率不确定');modal.close();addTangent(+i,x)}catch(e){$('pointError').textContent=e.message}
  },
  table(i){
    const o=compiled.curves[i];showDialog('函数数值表',formula(curveIndex(i)+'(x)='+o.tex)+'<div class="grid"><label class="field">起点<input id="ts" value="-5"></label><label class="field">步长<input id="th" value="1"></label></div><div id="tv" class="stack" style="margin-top:18px"></div>',false,()=>actions.table(i));
    const update=()=>{try{
      let a=parseValue($('ts').value),d=parseValue($('th').value);
      $('tv').innerHTML=fact('x',curveIndex(i)+'(x)')+Array.from({length:12},(_,i)=>fact(pretty(a+i*d,5),pretty(o.fn(a+i*d),7))).join('')
    }catch{$('tv').textContent='请填写有效数字'}};
    $('ts').oninput=$('th').oninput=update;update()
  },
  color(i,v){saveUndo();S.curves[i].color=v;render()},
  lock(i){
    saveUndo();let c=S.curves[i];c.locked=!c.locked;
    if(c.locked)c.fixed=Object.fromEntries(compiled.curves[i].model.letters.map(k=>[k,(c.local||S.p)[k]]));else delete c.fixed;
    if(c.locked&&S.selected===+i)S.tool='pan';
    render();toast(c.locked?'已固定当前形状，参数变化不会影响它':'已解锁，重新跟随参数')
  },
  eye(i){saveUndo();S.curves[i].hidden=!S.curves[i].hidden;if(S.selected===+i)S.tool='pan';render()},
  del(i){
    saveUndo();S.curves.splice(+i,1);S.lines=S.lines.filter(l=>l.i!==+i);
    for(const l of S.lines)if(l.i>+i)l.i--;
    S.selected=0;delete S.selectedLine;S.tool='pan';render()
  },
  async copy(i,form){
    const m=compiled.curves[i].model,text=form==='letters'?m.tex:m.numTex;closeMenu();
    try{await navigator.clipboard.writeText(text);toast('LaTeX 已复制')}catch{showDialog('复制公式','<textarea readonly>'+esc(text)+'</textarea>')}
  },
  resetParams(){saveUndo();const o=compiled.curves[S.selected];if(o&&!o.c.locked){resetModel(o.model);delete o.c.values}render()},
  selectCurve(i){selectPlotCurve(+i)},selectLine(i){focusPlot(+i,true);flashMath('select',null,{j:+i})},
  separate(i){
    const c=S.curves[i];if(!c||c.locked)return;
    saveUndo();
    if(c.local){for(let k of compiled.curves[i].model.letters)if(!finite(S.p[k]))S.p[k]=c.local[k];delete c.local}else c.local={...S.p};
    render();toast(c.local?'已独立，调整这条曲线不会改变其他函数':'已恢复同名字母联动')
  },
  featureEye(){S.hideFeatures=!S.hideFeatures;requestDraw();persist()},
  analysis(_,__,el){
    menu(el,Object.entries(analysisLabels).map(([k,v],i)=>button('feature:'+k,['cross','axis-3d','chart-spline','axis-3d','eye-off'][i],k==='none'?'关闭分析':v,S.analysis===k?'active':'')).join(''))
  },
  feature(k){saveUndo();S.analysis=k;S.hideFeatures=false;render()},
  locate(i){const pt=cache.features[i];if(pt){S.view.x=pt.x;S.view.y=pt.y;extra.pinned=pt;requestDraw()}},
  markAt(i){S.view.x=S.marks[i].x;S.view.y=S.marks[i].y;requestDraw()},
  clearMarks(){saveUndo();S.marks=[];render()},
  removeLine(i){saveUndo();S.lines.splice(+i,1);delete S.selectedLine;render()},
  tangentHere(){if(extra.pinned)addTangent(extra.pinned.i,extra.pinned.x)},
  keepPoint(){if(!extra.pinned)return;saveUndo();let {x,y}=extra.pinned;S.marks.push({x,y});render()},
  closeFloat(){extra.pinned=null;clearFloat();requestDraw()},
  lineEdit:lineDialog,
  lineSave(i){
    let change={};try{for(let k of ['x','k','c'])if($('l'+k))change[k]=parseValue($('l'+k).value);
    if('x' in change&&!finite(slope(compiled.curves[S.lines[i].i].fn,change.x)))throw Error('此处切线斜率不确定');
    saveUndo();Object.assign(S.lines[i],change);delete S.lines[i].ends;delete S.locPin;modal.close();render()}catch(e){$('lineError').textContent=e.message}
  },
  range:rangeDialog,
  applyRange(k){
    try{const [a,b,h]=[0,1,2].map(i=>parseValue($('r'+i).value));if(a>=b||h<=0||h>b-a||abs(a)+abs(b)>1e6)throw Error('请检查上下界和步长');
    saveUndo();S.ranges[k]=[a,b,h];S.p[k]=rangeGuard('p.'+k,clamp(S.p[k],a,b));modal.close();render()}catch(e){$('rangeError').textContent=e.message}
  }
});
function plotCaption(){
  return compiled.curves.filter(o=>!o.c.hidden).map(({i,c,model})=>{
    const env=curveEnv(c),values=model.letters.map(k=>k+' = '+pretty(env[k],5));
    return curveIndex(i)+'(x) = '+gbPlain(model.ast)+(values.length?'  ('+values.join(', ')+')':'')
  }).join('    ·    ')
}
pages.plot={title:'表达式',prepare:prepPlot,panel:plotPanel,draw:plotDraw,caption:plotCaption,down:plotDown,drag:plotDrag,click:plotClick,up(d){if(d.key?.startsWith('mark:'))paintPanel()},
  spec:key=>({label:curveIndex(key==='new'?S.curves.length:+key.split('.')[1])+'(x)',vars:'x'+params,hint:'用 x 表示自变量。数字系数、a、b、k 等字母都能调。也可输入 r=…、x²+y²=9 或 x=cos(t); y=sin(t)。'})};

// 控制点由函数本身的特征点生成，只有“调形”接管拖动。
function characteristicHandles(o,rect){
  const {model:m,fn,c}=o,{L,R,lo,hi}=rect;
  const h=m.val('dx'),v=m.val('dy');
  let n=0;
  const dot=(x,y,color,title,key,pos)=>{
    if(!finite(x+y)||x<L||x>R||y<lo||y>hi||handles.some(p=>Math.hypot(x-p.x,y-p.y)*G.u<30))return;
    grabDot(x,y,color,title,key,pos);n++
  };
  if(['log','exp'].includes(m.kind)&&['rate','inner','base','amp','bias'].every(k=>m.roles[k])){
    const b=m.val('base'),a=m.val('amp'),u=m.val('rate'),p=m.val('inner'),d=m.val('bias')+v;
    if(!u||b<=0||b===1&&m.kind==='log')return false;
    const x0=h-p/u;
    if(m.kind==='exp'){
      straight(0,d,'#9aa9c2',1.5,[6,5]);
      dot(x0,d+a,c.color,'系数 '+pretty(a),'expAmp','nw');
      if(a){
        let s=b>1&&d+a*b>hi||b>1&&d+a*b<lo?-1:1;
        const t=x0+s/u;dot(t,fn(t),colors[2],'底数 '+pretty(b),'expBase','ne')
      }
      dot(clamp(x0-2/u,L,R),d,colors[3],'渐近线','expBias','sw')
    }else{
      straight(Infinity,x0,'#9aa9c2',1.5,[6,5]);
      dot(x0+b/u,d+a,c.color,'底数 '+pretty(b),'logBase','ne');
      dot(x0+1/u,d,colors[2],'竖移','logBias','sw');
      dot(x0,clamp(S.view.y-1.4,lo,hi),colors[3],'定义域边界','logEdge','nw')
    }
  }else if(m.kind==='poly'&&m.degree===2&&['coef0','coef1','coef2'].every(k=>m.roles[k])){
    const a=m.val('coef2'),b=m.val('coef1');if(!a)return false;
    const x=h-b/(2*a),y=fn(x);
    dot(x,y,c.color,'平移顶点','moveFn','nw');
    if(new Set(['coef0','coef1','coef2'].map(k=>m.roles[k].loc)).size===3){
      const u=Math.min(2,Math.sqrt(1.6/abs(a)));
      for(let sign of [1,-1]){
        const z=x+sign*u;
        const before=n;dot(z,fn(z),colors[2],'开口 '+pretty(a),'opening','ne');
        if(before<n)break
      }
    }
  }else if(['vertex','power','sqrt','abs','cbrt','reciprocal'].includes(m.kind)&&['amp','rate','inner','bias'].every(k=>m.roles[k])){
    const a=m.val('amp'),u=m.val('rate'),p=m.val('inner'),d=m.val('bias')+v;
    if(!u)return false;
    const x=h-p/u,t=x+1/u;
    if(m.kind==='reciprocal'){
      straight(Infinity,x,'#9aa9c2',1.4,[5,5]);straight(0,d,'#9aa9c2',1.4,[5,5])
    }else if(finite(fn(x)))dot(x,fn(x),c.color,'平移','moveFn','sw');
    dot(t,fn(t),colors[2],'系数 '+pretty(a),'expAmp','ne')
  }
  return n>0
}
function dragFeature(m,d,dx,dy,round){
  if(d.key==='expAmp')m.assign('amp',round(d.amp+dy));
  if(d.key==='expBase'&&d.amp){
    const z=d.base.y+dy-d.bias-d.dy,ratio=z/d.amp;
    let b=d.exponent>0?ratio:ratio>0?1/ratio:100;
    m.assign('base',round(clamp(b,.01,100)))
  }
  if(d.key==='expBias'||d.key==='logBias')m.assign('bias',round(d.bias+dy));
  if(d.key==='logEdge')m.assign('dx',round(d.dx+dx));
  if(d.key==='logBase'){
    let b=clamp(round(d.baseValue+dx*d.rate),.01,100);
    if(b===1)b=d.baseValue>1?1.001:.999;
    m.assign('base',b)
  }
  if(d.key==='opening'&&d.coef2){
    const u=-d.coef1/(2*d.coef2),w=d.coef0-d.coef2*u*u;
    let a=round(d.coef2+dy/((d.base.x-d.dx-u)**2));
    if(a===0)a=.001;
    m.assign('coef2',a);m.assign('coef1',-2*a*u);m.assign('coef0',w+a*u*u)
  }
}
