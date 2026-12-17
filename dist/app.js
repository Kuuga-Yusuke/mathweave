'use strict';
const storeKey='mathscape.studio.v1';
let pendingSave=0;
function pack(){
  let current=structuredClone(S);if(current.p)delete current.p.x;
  return {version:1,current,prefs,saved,planes:planeBook,...(current.exam&&practiceBackup?{returnTo:practiceBackup.s}:{})}
}
function persist(){
  clearTimeout(pendingSave);
  pendingSave=setTimeout(()=>{try{localStorage.setItem(storeKey,JSON.stringify(pack()))}catch{}},300)
}
function historyButtons(){
  document.querySelector('[data-act=undo]').disabled=!undos.length;
  document.querySelector('[data-act=redo]').disabled=!redos.length
}
function saveUndo(snapshot=structuredClone(S)){
  undos.push(snapshot);if(undos.length>60)undos.shift();redos=[];historyButtons()
}
function historyMove(from,to){
  if(!from.length)return;stopMotion();to.push(structuredClone(S));S=from.pop();render()
}
function stopMotion(){
  walkStop();
  if(anim){anim=null;requestDraw();$$('button.play').forEach(el=>el.innerHTML=I('play',14));persist()}
  if(S.spin){S.spin=false;requestDraw()}
  if(playing)cancelAnimationFrame(playing);playing=0
}
function animate(t){
  if(anim?.lh)return lhAnimate(t);
  if(anim){
    let d=anim;
    if(!d.time)d.time=t;
    let delta=Math.min(t-d.time,66)/1000;d.time=t;
    d.val+=delta*(d.max-d.min)*.16*d.dir;
    if(d.val>d.max||d.val<d.min){d.val=clamp(d.val,d.min,d.max);d.dir*=-1}
    changeControl(d.key,+clamp(d.min+Math.round((d.val-d.min)/d.step)*d.step,d.min,d.max).toFixed(8));
    if(S.pivot&&!S.vertical)S.c=S.pivot[1]-S.m*S.pivot[0];updateRanges();
  }else if(S.spin){
    S.yaw+=clamp(t-(extra.lastTime||t),0,60)*.0004;extra.lastTime=t
  }else return;
  requestDraw();playing=requestAnimationFrame(animate)
}
function startPlay(key,el){
  let was=anim?.key===key;stopMotion();
  if(was){requestDraw();return}
  let range=document.querySelector('[data-range="'+key+'"]');
  if(!range)return;
  saveUndo();
  anim={key,val:get(key),time:0,dir:1,min:+range.min,max:+range.max,step:+range.step};
  el.innerHTML=I('pause',14);playing=requestAnimationFrame(animate)
}
function changeModule(m,i){
  stopMotion();if(modal.open)modal.close();closeMenu();
  if(S.mod===m&&i==null)return;
  if(i==null&&saved[m]){S=saved[m]}
  else{
    if(i!=null&&m===S.mod)saveUndo();
    S=fromExample(m,i??0)
  }
  S.spin=false;
  render(true)
}
function openModule(m,i){
  if(!pages[m])return;if(S.exam)exitExam();
  if(m!==S.mod){
    stopMotion();saved[S.mod]=structuredClone(S);undos=[];redos=[];
    document.body.classList.remove('tall','folded');
  }
  changeModule(m,i)
}
function switchType(k){
  if(gbEnabled()&&gbInputKinds.includes(k))return gbAddDefault(k);
  if(k===S.type&&inLH())return actions.lhOpen('diff');
  if(k===S.type)return;
  if(S.mod==='plot'&&Object.hasOwn(variations.plot,k)){gotoPlane(k);return}
  const i=S.mod==='space'&&k==='double'?wedgeExample:examples[S.mod].findIndex(e=>e.type===k);
  openModule(S.mod,i)
}
function exportMenu(el){
  menu(el,((S.mod!=='kit'||drawingOverlay())?button('download','image-down','保存图片 PNG'):'')+button('project','file-down','保存作品文件')+button('restore','folder-open','打开作品文件')+'<hr>'+button('help','circle-help','使用帮助'))
}
function download(blob,name){
  if(!blob)return;
  let a=document.createElement('a'),url=URL.createObjectURL(blob);
  a.href=url;a.download=tr('数境-')+tr(modules[S.mod][0])+name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
function exportImage(){
  closeMenu();stopMotion();hover=null;
  if(S.mod==='complex'&&!drawingOverlay()){extra.exporting=true;cache.colorKey=null}
  redraw();extra.exporting=false;
  let out=document.createElement('canvas'),ctx=out.getContext('2d');
  const legends=()=>S.curves.filter(c=>!c.hidden).map(c=>{
    const used=compile(c.raw,'x'+params).used.filter(k=>k!=='x');
    const values=used.map(k=>k+'='+fmt(curveEnv(c)[k],5));
    return (compiled.curves.find(o=>o.c===c)?.model?.tex??c.raw)+(values.length?'  ('+values.join(', ')+')':'')
  }).join('   ·   ');
  const notes=(S.exam?qaMeta(currentQuestion())+'    ':'')+(walkOpen()?currentQuestion().title+' · '+S.walkPos+'/'+currentQuestion().frames.length:answerOpen()?solutions[S.exam].short:pages[S.mod].caption?.()||(S.mod==='plot'?legends():S.raw||examples[S.mod][S.index].name));
  out.width=canvas.width;out.height=canvas.height+Math.round(52*dpr);
  ctx.drawImage(canvas,0,0);ctx.scale(dpr,dpr);
  ctx.fillStyle='#f5f8fd';ctx.fillRect(0,H,W,54);ctx.fillStyle='#214baf';ctx.font='600 16px "Microsoft YaHei"';ctx.fillText(tr('数境'),16,H+31);
  ctx.fillStyle='#475877';ctx.font='15px "Segoe UI","Microsoft YaHei"';ctx.fillText(tr(notes),english?122:70,H+31,W-(english?138:88));
  out.toBlob(b=>download(b,'.png'),'image/png')
}
function validateProject(v){
  if(!v||v.version!==1||!v.current||!Object.hasOwn(modules,v.current.mod))throw Error();
  let r=v.current,model=fromExample(r.mod,r.index);
  if(r.type!==model.type||!Number.isInteger(r.index))throw Error();
  const checkTree=(o,depth=0)=>{
    if(!o||typeof o!=='object'||depth>8)throw Error();
    for(const [key,x] of Object.entries(o)){
      if(!/^[a-zA-Z0-9_]+$/.test(key)||['constructor','__proto__','prototype'].includes(key))throw Error();
      if(x&&typeof x==='object')checkTree(x,depth+1);
      if(typeof x==='string'&&(/[<>&"'\x60]/.test(x)&&!['raw','low','high','X','Y','Z','weight','vx','vy','vz','ma','mb','va','vb','values'].includes(key)||x.length>1500))throw Error();
      if(typeof x==='number'&&!finite(x))throw Error()
    }
  };
  // Keep the imported board as an undoable reset target, including across
  // a reload. Check it independently and never accept nested reset targets.
  const {boardOrigin,...contents}=r;
  checkTree(contents);if(r.board)gbValidate(r);
  lhValidate(r,model);
  if(boardOrigin!==undefined){
    if(!r.board||!gbEnabled(r)||!boardOrigin?.board||!gbEnabled(boardOrigin)||boardOrigin.boardOrigin!==undefined)throw Error();
    r={...contents,boardOrigin:validateProject({version:1,current:boardOrigin})}
  }
  for(let [key,x] of Object.entries(model)){
    if(typeof x==='number'&&!finite(r[key]??x)||typeof x==='boolean'&&typeof (r[key]??x)!=='boolean')throw Error()
  }
  if(r.walkPos!==undefined){
    const q=questions.find(v=>v.id===r.exam);
    const checkView=t=>t&&finite(t.x+t.y+t.z)&&t.z>=.52&&t.z<=20;
    if(!q?.frames||!Number.isInteger(r.walkPos)||r.walkPos<0||r.walkPos>q.frames.length||r.figurePage!==undefined||!checkView(r.figureView))throw Error();
    if(r.walkParam!==undefined){
      const id=q.frames[r.walkPos-1]?.ink.match(/special live (\w+)/)?.[1],spec=liveLabs[id];
      if(!spec||!finite(r.walkParam)||r.walkParam<spec.min||r.walkParam>spec.max||spec.step===1&&!Number.isInteger(r.walkParam))throw Error()
    }
    if(r.preWalkView&&(!solutions[r.exam]||!checkView(r.preWalkView)||!Number.isInteger(r.preWalkView.pos)||r.preWalkView.pos<0||r.preWalkView.pos>=solutionInfo(q).labels.length))throw Error()
  }else if(questions.find(v=>v.id===r.exam)?.data)throw Error();
  if(r.figurePage!==undefined&&(!r.exam||!Object.hasOwn(solutions,r.exam)||!Number.isInteger(r.figurePage)||r.figurePage<0||r.figurePage>=solutionInfo({id:r.exam}).labels.length||!r.figureView||!finite(r.figureView.x+r.figureView.y+r.figureView.z)||r.figureView.z<.52||r.figureView.z>20))throw Error();
  if(r.workSource!==undefined){
    if(!inWorkDemo(r)||r.workSource?.exam!=='g25-14'||r.workSource.mod!=='calc'||r.workSource.workSource!==undefined)throw Error();
    r.workSource=validateProject({version:1,current:r.workSource})
  }
  if(r.exam&&!inWorkDemo(r)&&!questions.some(q=>q.id===r.exam&&q.setup.type===r.type&&q.setup.mod===r.mod))throw Error();
  if(r.n!==undefined&&(!Number.isInteger(r.n)||r.n<0||r.n>(r.type==='double'?26:r.type==='taylor'?10:100)))throw Error();
  if(r.N!==undefined&&(!Number.isInteger(r.N)||r.N<1||r.N>40))throw Error();
  if(r.surfaceStyle!==undefined&&!['color','lines','both'].includes(r.surfaceStyle)||r.density!==undefined&&!['low','normal','high'].includes(r.density))throw Error();
  if(r.mod==='complex'&&r.lift!==undefined){
    if(!finite(r.lift)||r.lift<0||r.lift>100||!finite(r.liftYaw)||abs(r.liftYaw)>TAU||!finite(r.liftTilt)||r.liftTilt<.12||r.liftTilt>1.43||
       !finite(r.liftZoom)||r.liftZoom<.2||r.liftZoom>8||!finite(r.liftX)||!finite(r.liftY)||abs(r.liftX)>1e7||abs(r.liftY)>1e7)throw Error()
  }
  if(r.mod==='space'&&(!finite(r.scale)||r.scale<.1||r.scale>12||!finite(r.span)||r.span<=0||r.span>1e7))throw Error();
  if(r.mod==='signal'&&(!finite(r.T)||r.T<.1||r.T>100||!finite(r.period)||r.period<=0))throw Error();
  if(r.mod==='kit'&&(!Array.isArray(r.history)||r.history.length>18))throw Error();
  if(!r.view||!finite(r.view.z)||r.view.z<.003||r.view.z>4000||!finite(r.view.x+r.view.y)||Math.max(abs(r.view.x),abs(r.view.y))>1e7)throw Error();
  function numbersOnly(o){
    if(o!==undefined&&(!o||Array.isArray(o)||typeof o!=='object'||Object.values(o).some(v=>!finite(v))))throw Error()
  }
  for(const k of ['p','tune','tuneX','tuneY','tuneZ','tunelow','tunehigh','tuneweight','tunevx','tunevy','tunevz','initial'])numbersOnly(r[k]);
  if(r.card!=null&&(!Number.isInteger(r.card)||!formulaCards[r.card]))throw Error();
  if(r.ranges!=null){
    if(!r.ranges||typeof r.ranges!=='object'||Array.isArray(r.ranges))throw Error();
    for(const range of Object.values(r.ranges))if(!Array.isArray(range)||range.length!==3||!range.every(finite)||range[0]>=range[1]||range[2]<=0)throw Error()
  }
  if(['param2','polar'].includes(r.type)&&(!(r.t0<r.t1)||!finite(r.t0+r.t1+r.t)))throw Error();
  if(['pathInt','surfInt'].includes(r.type)){
    if(!['scalar','vector'].includes(r.measure)||!finite(r.cut)||r.cut<0||r.cut>100)throw Error();
    if(r.type==='surfInt'&&!Object.hasOwn(surfBases,r.baseZone)||r.type==='pathInt'&&!(r.t0<r.t1))throw Error()
  }
  if(r.mod==='plot'&&r.rulers!==undefined)validateRulers(r.rulers);
  if(r.mod==='plot'&&r.type!=='plot'){
    for(const k of ['poleX','poleY'])if(r[k]!=null&&(!finite(r[k])||abs(r[k])>1e7))throw Error();
    if(r.reference)checkReference(r.reference,r.type);
    if(r.locPin&&(!finite(r.locPin.x)||!finite(r.locPin.y)))throw Error();
    if(r.lines!=null&&(!Array.isArray(r.lines)||r.lines.length>8||r.lines.some(l=>l.kind!=='line'||!finite(l.k)||!finite(l.c)||!colors.includes(l.color)||typeof l.vertical!=='boolean')))throw Error();
    for(const line of r.lines||[])if(line.ends){
      const c=normalLine(line);
      if(!Array.isArray(line.ends)||line.ends.length!==2||line.ends.some(p=>!locFinite(p)||abs(p.x*c.nx+p.y*c.ny-c.c)>1e-6*Math.max(1,abs(c.c))))throw Error()
    }
    for(const group of [r.tune,r.tuneX,r.tuneY])for(const key of ['stretch','stretchX','stretchY'])if(group?.[key]!=null&&group[key]<=0)throw Error();
  }
  if(r.mod==='plot'&&r.type==='plot'){
    if(!Array.isArray(r.curves)||!Array.isArray(r.lines)||!Array.isArray(r.marks))throw Error();
    if(r.curves.length>10||r.lines.length>120||r.marks.length>200)throw Error();
    for(const c of r.curves){for(let k of ['local','initial','tune'])numbersOnly(c[k]);compile(c.raw,'x'+params);if(c.locked&&(!c.fixed||Object.values(c.fixed).some(v=>!finite(v))))throw Error();if(!colors.includes(c.color))throw Error()}
    for(const l of r.lines)if(l.kind==='tangent'&&!r.curves[l.i])throw Error();
    for(let l of r.lines)if(!colors.includes(l.color)||!['tangent','line'].includes(l.kind))throw Error();
    for(let p of r.marks)if(!finite(p.x+p.y)||p.name!==undefined)throw Error();
    if(!Object.hasOwn(analysisLabels,r.analysis))throw Error()
  }
  return {...model,...r,spin:false}
}
async function openProject(file){
  if(!file)return;
  const prev=S;
  try{
    if(file.size>2000000)throw Error();
    const v=JSON.parse(await file.text()),next=validateProject(v);
    if(next.board&&gbEnabled(next)){
      delete next.boardOrigin;
      next.boardOrigin=structuredClone(next)
    }
    stopMotion();if(S.mod===next.mod)saveUndo();else{saved[S.mod]=structuredClone(S);undos=[];redos=[]}
    S=next;render(true);toast('已载入作品')
  }catch{S=prev;render();toast('无法读取，请使用数境导出的作品文件')}
  $('openFile').value=''
}
function setPanelMode(mode){
  document.body.classList.toggle('folded',mode==='folded');document.body.classList.toggle('tall',mode==='tall');paintCorner()
}
function settingsMenu(anchor){
  let body=(S.mod==='space'?(contourMode()==='lines'?'':check('mesh','曲面网格'))+check('pref.grid','底面网格',prefs.grid):check('pref.grid','网格',prefs.grid)+(S.mod!=='signal'?check('pref.minor','细分网格',prefs.minor)+check('pref.axis','坐标轴',prefs.axis)+check('pref.coords','坐标读数',prefs.coords):''))+
  (!['signal','space'].includes(S.mod)?check('pref.labels','图形标注',prefs.labels):'')+
  (S.mod==='plot'&&!isLocus()?check('numeric','显示参数代入式',S.numeric):'')+button('reload','rotate-ccw',S.exam?L('还原本题','Reset question'):S.card!=null?L('还原试绘卡','Reset card'):L('还原本例','Reset example'))+button('help','circle-help','使用帮助');
  if(['plot','geo','calc','space','signal','complex'].includes(S.mod))body=check('pref.dragFormula','操作时显示公式浮签',prefs.dragFormula!==false)+(S.mod==='plot'?check('pref.dragPreview','调形时虚线对照上一步',prefs.dragPreview!==false):'')+body;
  if(S.mod==='plot'||S.mod==='calc'||S.mod==='geo')body=check('pref.snap',S.mod==='geo'?L('吸附几何特殊点','Snap to geometry points'):L('吸附函数特殊点','Snap to key points'),snapEnabled())+body;
  if(['plot','calc','geo'].includes(S.mod))body=check('pref.exact',L('优先显示精确坐标','Prefer exact coordinates'),prefs.exact!==false)+body;
  menu(anchor,'<div class="settings"><h3>图像设置</h3>'+body+'</div>')
}
Object.assign(actions,{
  plotTab:key=>switchType(key),switch:m=>openModule(m),modules:learningMap,examples:()=>exampleLibrary(),gallery,load:(m,i)=>openModule(m,+i),lesson,help,
  close:()=>modal.close(),keys:renderKeys,insert:(i,j)=>insertText(keys[i][j][1]),backspace:()=>insertText('erase'),
  clear(){let el=formulaField();el.value='';el.focus();if(editSpec?.rows)syncPieceEntry();else previewFormula()},
  edit:editFormula,commit:commitFormula,
  undo:()=>historyMove(undos,redos),redo:()=>historyMove(redos,undos),
  play:(key,_,el)=>startPlay(key,el),
  seg(k,v){stopMotion();if(k==='type')switchType(v);else{saveUndo();set(k,v);render()}},
  fold(){setPanelMode(document.body.classList.contains('folded')?'':mobile()&&!document.body.classList.contains('tall')?'tall':'folded')},
  settings:(_,__,el)=>settingsMenu(el),export:(_,__,el)=>exportMenu(el),download:exportImage,
  project(){
    closeMenu();
    // A shared file contains exactly the current diagram, never a previous
    // teacher's copy or objects the student has deleted since opening it.
    const current=pack().current;delete current.boardOrigin;
    download(new Blob([JSON.stringify({version:1,current})],{type:'application/json'}),'.json')
  },
  restore(){closeMenu();$('openFile').click()},
  reload:restoreOrigin,zoom:n=>{fitView(+n>0?1.25:.8);persist()},home:resetView,
  async fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{setPanelMode(document.body.classList.contains('folded')?'':'folded');toast('当前浏览器限制全屏，已切换画布大小')}}
});
function hideValuesSoon(){if(S.type==='plot'&&S.curves[S.selected])S.curves[S.selected].values=true;clearTimeout(extra.hideTimer);extra.hideTimer=setTimeout(()=>{extra.showValues=false;requestDraw()},2400)}
function inputNumber(key,n){
  n=rangeGuard(key,n,true);validateControls(key,n);
  if(!finite(n)||abs(n)>1e7)throw Error('请输入有效数值，绝对值不超过一千万');
  if(key==='rulers.x'||key==='rulers.y'){
    if(n!==get(key))rulerChange({[key.at(-1)]:n});
    return
  }
  const r=document.querySelector('[data-range="'+key+'"]');
  if((key==='t0'&&n>=S.t1)||(key==='t1'&&n<=S.t0))throw Error('请保持起始参数小于结束参数');
  if(key==='n'&&S.type==='taylor'&&(!Number.isInteger(n)||n<0||n>10))throw Error(L('请输入 0 到 10 的整数','Use a whole number from 0 to 10'));
  if((['n','N'].includes(key)&&r)&&(!Number.isInteger(n)||n<+r.min||n>+r.max))throw Error('请输入 '+r.min+' 到 '+r.max+' 的整数');
  if((S.mod==='geo'&&['a','b'].includes(key)||['r','period','span','T','u1','v1'].includes(key))&&n<=0)throw Error('此处需要大于零的数');
  if(key==='bandWidth'&&(n<.1||n>25))throw Error('宽度范围是 0.1 到 25');
  if(['cut','travel','lift'].includes(key)&&(n<0||n>100))throw Error('请输入 0 到 100 之间的百分比');
  if(key==='t'&&(n<S.t0||n>S.t1))throw Error('参数不能超出起止范围');
  if(S.mod==='signal'&&(['freq','omega'].includes(key))&&abs(n)>(key==='omega'?8:5))throw Error('请选择图中频率范围内的数值');
  if(S.mod==='signal'&&key==='T'&&(n<.1||n>100))throw Error('观测范围为 0.1 到 100 秒');
  saveUndo();changeControl(key,n);motionControl(key);if(key==='t0'||key==='t1'){if(!isFieldType())S.t=clamp(S.t,S.t0,S.t1);render();return}if(S.pivot&&key==='m')S.c=S.pivot[1]-S.m*S.pivot[0];extra.showValues=true;updateRanges();requestDraw();persist();if(S.mod==='plot')hideValuesSoon()
}
document.addEventListener('click',ev=>{
  const el=ev.target.closest('[data-act]');if(!el||el.disabled||el.dataset.act==='fold'&&extra.handleDrag)return;
  let [name,a,b]=el.dataset.act.split(':');
  if(!popup.hidden&&!popup.contains(el)&&popup.anchor!==el)closeMenu();
  if(name!=='play'&&name!=='home'&&name!=='lhAuto'&&anim)stopMotion();
  if(walkActive&&!['walkRun','walkSpeed','zoom','home','fold','fullscreen'].includes(name))walkStop();
  actions[name]?.(a,b,el)
});
let rangeFinger=null,rangeAlt=false,rangeTouch=false;
document.addEventListener('keydown',event=>{if(rangeFinger!==null&&event.key==='Alt'){rangeAlt=true;clearSnap();requestDraw()}});
document.addEventListener('keyup',event=>{if(event.key==='Alt')rangeAlt=false});
window.addEventListener('blur',()=>{rangeAlt=false;rangeFinger=null;releaseSnap()});
function liftSlider(event){
  if(event.pointerId!==rangeFinger)return;
  rangeFinger=null;rangeAlt=rangeTouch=false;releaseSnap();
  if(motionTag?.control)endMotionTag()
}
document.addEventListener('pointerup',liftSlider);
document.addEventListener('pointercancel',liftSlider);
document.addEventListener('pointerdown',ev=>{
  if(!popup.hidden&&!popup.contains(ev.target)&&!popup.anchor?.contains(ev.target))closeMenu();
  if(ev.target.matches('[data-range]'))clearSnap();
  const el=ev.target;if(el.matches('[data-range]')){rangeFinger=ev.pointerId;rangeAlt=ev.altKey;rangeTouch=ev.pointerType==='touch';stopMotion();saveUndo();el.saved=true}
});
document.addEventListener('input',ev=>{
  let el=ev.target,k=el.dataset.range;
  if(k){
    if(k==='lhX'&&anim)stopMotion();
    if(!el.saved){saveUndo();el.saved=true}
    previewWhileTuning();changeControl(k,snappedControl(k,+el.value,ev));motionControl(k,rangeFinger!==null);if(S.pivot&&k==='m')S.c=S.pivot[1]-S.m*S.pivot[0];extra.showValues=true;updateRanges();requestDraw();persist();if(S.mod==='plot')hideValuesSoon()
  }
  if(el.dataset.text){if(!el.saved){saveUndo();el.saved=true}set(el.dataset.text,el.value);requestDraw();persist()}
});
document.addEventListener('change',ev=>{
  let el=ev.target,data=el.dataset;
  if(data.range||data.text)el.saved=false;if(data.range&&S.mod==='plot')hideValuesSoon();
  if(data.num){
    stopMotion();
    try{inputNumber(data.num,parseValue(el.value));el.value=fmt(get(data.num),7)}catch(e){toast(e.message);el.value=fmt(get(data.num),6)}
  }
  if(data.check){
    stopMotion();
    let k=data.check;
    if(S.type==='double'&&['normal','swap','polar'].includes(k)){requestOrder(({normal:'x',swap:'y',polar:'r'})[k]);return}
    if(k.startsWith('pref.')){prefs[k.slice(5)]=el.checked;if(k==='pref.snap')clearSnap();if(k==='pref.dragFormula'||k==='pref.dragPreview')closeMotionTag();paintCorner();requestDraw();persist()}
    else{
      saveUndo();set(k,el.checked);
      if(k==='showLine'&&S.mod==='geo')applyLineVisibility(el.checked);
      if(gbEnabled())gbControlChange(k);
      if(k==='vertical'&&S.pivot)S.c=S.vertical?S.pivot[0]:S.pivot[1]-S.m*S.pivot[0];
      render()
    }
  }
});
$('openFile').onchange=ev=>openProject(ev.target.files[0]);
modal.addEventListener('click',e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
modal.addEventListener('close',()=>{if(!modal.open){modal.innerHTML='';editSpec=null}});
// Esc and Delete can turn a pointer focus into a keyboard outline. Keep the
// canvas focused and restore the ring on the very next navigation keystroke.
document.addEventListener('keydown',e=>{
  const quiet=e.key==='Escape'&&(e.target===canvas||modal.open)||e.key==='Delete'&&e.target===canvas;
  canvas.classList.toggle('quiet-focus',quiet)
},true);
canvas.addEventListener('blur',()=>canvas.classList.remove('quiet-focus'));
document.addEventListener('keydown',e=>{
  if(e.isComposing||e.keyCode===229)return;
  if(modal.open){
    if(e.key==='Enter'&&e.target.closest('.piece-row')){
      e.preventDefault();
      if(e.ctrlKey||e.metaKey)commitFormula();
      else{const fields=$$('#pieceEditor input'),next=fields[fields.indexOf(e.target)+1];if(next){next.focus();next.select()}else if(!$('modal').querySelector('[data-act="commit"]').disabled)commitFormula()}
      return
    }
    if(e.key==='Enter'&&e.target.id==='formula-entry'&&!e.shiftKey){e.preventDefault();commitFormula()}
    if(e.key==='Enter'&&e.target.tagName==='INPUT'){const el=modal.querySelector('.dialog-foot .primary');if(el){e.preventDefault();el.click()}}
    return
  }
  if(e.target.matches('input,textarea,select')&&e.target.type!=='range'){
    if(e.key==='Enter'&&e.target.tagName==='INPUT')e.target.blur();return
  }
  if(e.key==='Delete')return gbDeleteKey(e);
  if(walkKeys(e))return;
  if(e.key==='Escape'&&drag?.kind==='item'&&!drag.camera){e.preventDefault();cancelItemDrag(true);return}
  if((e.ctrlKey||e.metaKey)&&['z','y'].includes(e.key.toLowerCase())){e.preventDefault();if(e.shiftKey||e.key==='y')actions.redo();else actions.undo();return}
  if(e.key==='Escape'&&answerOpen()){leaveAnswer();return}
  if(e.key==='Escape'){delete extra.gbNamePick;delete extra.gbPlotPoint;closeMenu();stopMotion();if(S.mod==='plot'&&!isLocus())changeTool('pan');else if(isLocus())actions.tool('pan');else if(gbEnabled()&&!S.board.lesson)gbTool('pan');else{clearFloat();notice('');requestDraw()}return}
  if(e.key==='?')help();
  if(e.key==='0')resetView();
  if(e.key==='+'||e.key==='=')fitView(1.25);
  if(e.key==='-')fitView(.8);
  if(drawingOverlay())return;
  if(e.target===canvas&&inNewton()&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();stopMotion();actions.newtonAt(clamp(S.travel+(e.key==='ArrowRight'?1:-1)*(S.hi<S.lo?-1:1),0,100));return}
  if(e.target===canvas&&e.key.startsWith('Arrow')&&(G||S.mod==='space')){
    e.preventDefault();let dx=+(e.key==='ArrowRight')-+(e.key==='ArrowLeft'),dy=+(e.key==='ArrowUp')-+(e.key==='ArrowDown');
    if(S.mod==='space'){S.yaw+=.13*dx;S.pitch=clamp(S.pitch+.13*dy,-PI/2,PI/2)}
    else if(liftReady())rotateLift(.13*dx,.13*dy);
    else{S.view.x+=dx*50/G.u;S.view.y+=dy*50/G.u}requestDraw()
  }
});
// A cancelled drag must not use up an undo slot or clear the redo history.
function cancelItemDrag(explicit=false){
  let undoPoint=drag?.undoPoint;
  clearSnap();drag=null;hover=null;canvas.classList.remove('grab');closeMotionTag();
  if(!undoPoint){requestDraw();return}
  S=undoPoint.s;undos=undoPoint.back;redos=undoPoint.forward;render();
  if(explicit)toast(L('已取消本次调整','Adjustment cancelled'))
}
const touches=new Map();let pinch=null;
const dist2=()=>{let [a,b]=touches.values();return Math.hypot(a.px-b.px,a.py-b.py)};
canvas.oncontextmenu=e=>e.preventDefault();
canvas.addEventListener('pointerdown',e=>{
  if(e.button===1){if(S.mod!=='complex'||drawingOverlay())return;e.preventDefault()}
  clearSnap();delete extra.geoTap;let p=pointer(e);hover=p;touches.set(e.pointerId,p);
  canvas.setPointerCapture(e.pointerId);clearFloat();
  if(S.mod==='plot'&&!isLocus())extra.pinned=null;
  if(touches.size===2){cancelItemDrag();pinch=dist2();return}
  if(touches.size>2)return;
  const what=drawingOverlay()?{key:'answerPan',camera:true}:pages[S.mod].down?.(p);
  if(what||S.spin)stopMotion();if(what?.key!=='gbNote'&&!what?.ruler)motionStart(what,p);
  drag={start:p,prev:p,moved:false,kind:what?'item':'pan',...what};
});
function pointerMove(e){
  let p=pointer(e);hover=p;delete extra.geoTap;
  if(touches.has(e.pointerId))touches.set(e.pointerId,p);
  if(touches.size>=2&&pinch!==null){
    let [a,b]=touches.values(),dist=dist2();if(pinch>0&&dist>0)fitView(dist/pinch,(a.px+b.px)/2,(a.py+b.py)/2);
    pinch=dist;return
  }
  if(!drag||!touches.has(e.pointerId)){
    if(!drag&&['plot','geo','calc','complex'].includes(S.mod))requestDraw();return
  }
  let d=drag;
  if(!d.moved&&Math.hypot(p.px-d.start.px,p.py-d.start.py)<3)return;
  if(!d.moved){
    if(d.kind==='item'&&!d.camera){
      const back=undos.slice(),forward=redos;
      saveUndo();d.undoPoint={s:undos.at(-1),back,forward}
    }
    d.moved=true;canvas.classList.add('grab')
  }
  if(d.key==='answerPan'){S.figureView.x+=p.px-d.prev.px;S.figureView.y+=p.py-d.prev.py}
  else if(d.kind==='item')pages[S.mod].drag?.(d,p);
  else if(G&&S.mod!=='signal'){
    S.view.x-=(p.px-d.prev.px)/G.u;S.view.y+=(p.py-d.prev.py)/G.u
  }
  d.prev=p;requestDraw()
}
canvas.addEventListener('pointermove',pointerMove);
function endPointer(ev){
  touches.delete(ev.pointerId);if(touches.size<2)pinch=null;
  if(ev.type==='pointercancel'&&drag?.undoPoint){cancelItemDrag();return}
  let d=drag;drag=null;canvas.classList.remove('grab');
  if(!d)return;
  if(d.key==='answerPan'){hover=null;persist();requestDraw();return}
  if(!d.moved&&ev.type!=='pointercancel'&&!d.ruler)pages[S.mod].click?.(pointer(ev));
  else pages[S.mod].up?.(d);
  releaseSnap();if(motionTag)endMotionTag();
  if(ev.pointerType==='touch')hover=null;
  persist();requestDraw()
}
canvas.onpointerup=endPointer;canvas.onpointercancel=endPointer;
canvas.onpointerleave=()=>{if(!drag){hover=null;if(S.mod!=='space'&&S.mod!=='signal')requestDraw()}};
canvas.addEventListener('wheel',e=>{e.preventDefault();closeMotionTag();if(S.mod==='complex'){extra.wheeling=true;clearTimeout(extra.timer);extra.timer=setTimeout(()=>{extra.wheeling=false;requestDraw()},140)}fitView(Math.exp(clamp(-e.deltaY*.0015,-.42,.42)),e.offsetX,e.offsetY);persist()},{passive:false});
canvas.ondblclick=e=>{
 if(S.mod==='plot'&&!drawingOverlay()&&rulerHit(pointer(e)))return;
 if(!drawingOverlay()&&gbEnabled()&&gbDoubleClick(pointer(e)))return;
 if(drawingOverlay()||(!S.tool&&S.mod!=='calc')||['pan','rotate'].includes(S.tool))resetView()};
$('handle').onpointerdown=e=>{extra.handleStart=e.clientY;extra.handleDrag=false;$('handle').setPointerCapture(e.pointerId)};
$('handle').onpointerup=e=>{let delta=e.clientY-extra.handleStart;if(abs(delta)>16){extra.handleDrag=true;setPanelMode(delta>0?document.body.classList.contains('tall')?'':'folded':document.body.classList.contains('folded')?'':'tall');setTimeout(()=>extra.handleDrag=false,350)}};
document.onfullscreenchange=paintCorner;
window.addEventListener('resize',()=>{closeMenu();paintCorner();size();$$('.math-btn').forEach(fitFormula)});
window.addEventListener('pagehide',()=>{try{localStorage.setItem(storeKey,JSON.stringify(pack()))}catch{}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMotion()});
function boot(){
  changeShell();
  for(let el of $$('[data-icon]'))el.outerHTML=I(el.dataset.icon,+(el.dataset.size||19));
  try{
    let data=JSON.parse(localStorage.getItem(storeKey));
    if(data&&data.version===1){S=validateProject(data);prefs={...prefs,...data.prefs};saved=data.saved||{};
      for(const k of Object.keys(variations.plot)){
        if(data.planes?.[k]?.mod==='plot'&&data.planes[k].type===k){
          try{planeBook[k]=validateProject({version:1,current:data.planes[k]})}catch{}
        }
      }
      if(S.exam){
        examFilter.level=currentQuestion().level;
        if(data.returnTo&&!data.returnTo.exam){try{practiceBackup={s:validateProject({version:1,current:data.returnTo}),undos:[],redos:[]}}catch{}}
      }
    }
  }catch{S=fromExample('plot')}
  size();
  try{render()}catch(e){console.warn('恢复初始示例',e);S=fromExample('plot');render()}
  new ResizeObserver(size).observe($('stage'));
  document.fonts.ready.then(requestDraw)
}
boot();
applyRoute();
