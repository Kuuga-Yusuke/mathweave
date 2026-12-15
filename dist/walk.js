'use strict';
// The walkthrough only changes the overlay, never the learner's underlying experiment.
let walkTimer=0,walkBirth=0,walkSpeed=1,walkActive=false;
function walkOpen(){return !!S.exam&&Number.isInteger(S.walkPos)&&!!currentQuestion()?.frames}
function storyEnd(q=currentQuestion()){return walkOpen()&&S.walkPos===q.frames.length}
function drawingOverlay(){return walkOpen()||answerOpen()}
function walkStop(){
  clearTimeout(walkTimer);walkTimer=0;
  if(walkActive){walkActive=false;syncWalkButtons()}
}
function walkMainCTA(q){
  return q.frames?button('walk:1','play-circle',L('分步看推导','Walk through the solution'),'primary full step-cta'):''
}
actions.middle25=()=>{
 if(S.exam!=='h25-19')loadExam('h25-19');
 walkAdvance(4)
};
function legacyParts(q){
  const parent=canon(q),kids=parent?.parts;
  if(!kids)return '';
  return '<div class="partlinks"><span>'+L('分问实验','Explore by part')+'</span>'+[parent.id,...kids].map((id,i)=>{
    const k=questions.find(v=>v.id===id);
    const middle=parent.id==='h25-19'&&i===2?button('middle25','','(2)',q===parent&&walkOpen()&&S.walkPos>=4&&S.walkPos<=5?'active':'',L('第 2 问 · 余弦区间','Part 2 · Cosine interval')):'';
    return middle+button('exam:'+id,'',i===0&&parent.data?L('整题','All'):k.num.replace(/^[0-9]+/,'').replace('（','(').replace('）',')'),q.id===id?'active':'',''+k.title)
  }).join('')+'</div>'
}
function bookSolution(q){
  return `<div class="key-box"><div class="key-head">${I('circle-check',17)}<b>${L('参考答案','Answer')} ${answerLetter(q)}</b></div>${q.data.finals.map(({expr,ex})=>(expr&&expr!=='-'?formula(expr):'')+(ex.length?'<p>'+rich(ex[+english]||ex[0])+'</p>':'')).join('')}</div>`
}
function stepRow(q,i,open=false){
  const step=q.frames[i-1];
  return `<button class="walk-row${open?' current':''}" data-act="walk:${i}"><b>${i}</b><span>${rich(L(step.zh,step.en))}${formula(step.expr)}</span></button>`
}
function summarySteps(q){
  return '<div class="walk-list">'+q.frames.map((s,i)=>stepRow(q,i+1,walkOpen()&&S.walkPos===i+1)).join('')+'</div>'
}
function stepPanel(q){
  if(!S.walkPos)return '';
  const s=q.frames[S.walkPos-1],done=storyEnd(q);
  return `<section class="step-panel${done?' step-end':''}" aria-live="polite">
    <div class="between"><b>${stageGuide(q,S.walkPos)}${done?L('得出结论','Conclusion'):L('推导','Step')} · ${S.walkPos} / ${q.frames.length}</b>${button('walk:0','rotate-ccw',L('回到题设','Givens'),'tiny')}</div>
    <div>${rich(L(s.zh,s.en))}</div>${formula(s.expr)}</section>${done?solutionBox(q):''}`
}
function walkPrompt(q){
  const marked=progress[q.id]?.flag;
  return `<article class="taskbox story-box"><div class="between"><button class="source-button" data-act="exams">${I('notebook-pen',16)} ${qaMeta(q)}</button>${ib('flag',marked?'bookmark-check':'bookmark',marked?'移出待复习':'加入待复习',marked?'blue':'',17)}</div>
    <h2>${esc(q.title)}</h2>
    <div id="stepPanel">${stepPanel(q)}</div>
    ${legacyParts(q)}${gbCaseButton(q)}
    <div class="prompt">${rich(q.prompt)}</div>
    ${guideLinks(q)}<div id="storyChoices">${questionOptions(q)}</div>
    <div class="taskbuttons">${button('hint','lightbulb','提示','outline')+button('answer','pencil-line',q.manual?L('写思路','Write'):'作答','primary')+button('solution','list-checks','解析','outline')}</div>
    <div class="taskbuttons">${!q.data?button('walkExit','arrow-left',L('回到探索','My graph'),'light'):button('walk:'+q.frames.length,'scan-eye',L('看答案图','Answer graph'),'light')}${button('nextExam','arrow-right',L('下一题','Next question'),'outline')}</div>
    <div class="story-sources">${sourceLinks(q)}</div>
  </article>`
}
function walkAdvance(k,fromPlay=false){
  const q=currentQuestion();if(!q?.frames)return;
  if(modal.open)modal.close();
  if(!fromPlay)stopMotion();
  const n=clamp(Math.trunc(+k||0),0,q.frames.length),enter=!walkOpen();
  if(enter){
    saveUndo();if(answerOpen())S.preWalkView={pos:S.figurePage,...S.figureView};
    delete S.figurePage;S.figureView={x:0,y:0,z:1};
  }else if(n===0||storyLayers(q,n).box.join(' ')!==storyLayers(q,S.walkPos).box.join(' '))S.figureView={x:0,y:0,z:1};
  if(S.walkPos!==n)delete S.walkParam;
  S.walkPos=n;walkBirth=performance.now();
  if(enter||!$('stepPanel'))render(true);
  else{
    $('stepPanel').innerHTML=stepPanel(q);
    if($('storyChoices'))$('storyChoices').innerHTML=questionOptions(q);
    const middle=document.querySelector('.partlinks [data-act="middle25"]');
    if(middle)middle.classList.toggle('active',q.id==='h25-19'&&n>=4&&n<=5);
    $('scroll').scrollTop=0;fillWalkDock(q);requestDraw();persist()
  }
  if(fromPlay)walkSchedule();
}
function walkSchedule(){
  clearTimeout(walkTimer);
  if(!walkOpen()||storyEnd())return walkStop();
  const q=currentQuestion(),s=q.frames[S.walkPos-1],n=english?s?.en?.split(/\s+/).length*2.3:s?.zh?.length;
  const delay=(s?clamp(2700+(n||0)*115,5100,19000):1300)/walkSpeed;
  walkTimer=setTimeout(()=>{if(!walkOpen()||document.hidden||modal.open)return walkStop();walkAdvance(S.walkPos+1,true)},delay);
  syncWalkButtons()
}
function syncWalkButtons(){
  if(!$('walkRun'))return;
  const label=walkActive?L('暂停','Pause'):storyEnd()?L('重播','Replay'):L('播放','Play');
  const btn=$('walkRun');btn.innerHTML=I(walkActive?'pause':storyEnd()?'rotate-ccw':'play',16)+'<span>'+label+'</span>';
  btn.setAttribute('aria-label',label);btn.title=label+'  ·  '+L('空格','Space');
  btn.setAttribute('aria-pressed',String(walkActive))
}
function walkToggle(){
  if(!walkOpen())return;
  if(walkActive)return walkStop();
  stopMotion();walkActive=true;
  if(storyEnd())walkAdvance(0,true);
  else if(!S.walkPos)walkAdvance(1,true);
  else walkSchedule()
}
function walkExit(){
  if(!walkOpen())return;
  const q=currentQuestion();
  if(q.data){if(S.walkPos>0)walkAdvance(0);else showBank();return}
  stopMotion();saveUndo();delete S.walkPos;delete S.walkParam;
  if(S.preWalkView){const {pos,x,y,z}=S.preWalkView;S.figurePage=pos;S.figureView={x,y,z};delete S.preWalkView}
  else delete S.figureView;
  render(true)
}
Object.assign(actions,{
  walk:k=>walkAdvance(k),walkExit,walkRun:walkToggle,walkPrev:()=>walkAdvance(S.walkPos-1),walkNext:()=>walkAdvance(S.walkPos+1),
  walkSpeed:()=>{walkSpeed=walkSpeed===1?1.5:walkSpeed===1.5?2:walkSpeed===2?.7:1;$('walkSpeed').textContent=walkSpeed+'×';if(walkActive)walkSchedule()},
  walkAll:()=>showSolution()
});
function walkKeys(e){
  if(!walkOpen()||modal.open||e.altKey||e.ctrlKey||e.metaKey)return false;
  if(e.target.closest('input,textarea,select'))return false;
  if(e.key===' '&&e.target.closest('button')&&!e.target.closest('#walkDock'))return false;
  const act={ArrowLeft:actions.walkPrev,ArrowRight:actions.walkNext,' ':walkToggle,Escape:walkExit,Home:()=>walkAdvance(0),End:()=>walkAdvance(currentQuestion().frames.length)}[e.key];
  if(!act)return false;e.preventDefault();act();return true
}
function fillWalkDock(q){
  const root=$('walkDock'),i=S.walkPos,len=q.frames.length,part=q.frames[i-1],done=i===len;
  const speedTitle=L('播放速度','Playback speed');
  let fraction=i+'/'+len;
  if(!root.firstElementChild){
    root.innerHTML=`<div id="walkNote"></div><div id="walkLab"></div><div class="walk-console">
      <button data-act="walkRun" class="primary" id="walkRun"></button>
      <div class="timeline" id="walkTimeline"></div>
      <span id="walkIndex"></span>
      <button id="walkSpeed" data-act="walkSpeed" title="${speedTitle}" aria-label="${speedTitle}">${walkSpeed}×</button>
      ${button('walkPrev','chevron-left',L('上一步','Prev'),'walk-prev','',17)}
      ${button('walkNext','chevron-right',L('下一步','Next'),'walk-next','',17)}
    </div>`;
    $('walkTimeline').innerHTML=Array.from({length:len+1},(_,j)=>{
      const t=j?L('第 '+j+' 步','Step '+j):L('题设','Givens');
      return `<button data-act="walk:${j}" title="${t}" aria-label="${t}"><i></i></button>`
    }).join('')
  }
  const sub=part?L(part.zh,part.en):L('先读题，再点「下一步」看图形怎样变化。','Read the question, then choose Next to see the construction.');
  const label=done?L('结论','Result'):part?L('第 '+i+' 步','Step '+i):L('题设','Givens');
  $('walkNote').innerHTML=`<div class="walk-label">${label}${done&&q.paperChoice?' · '+answerLetter(q):''}</div><div class="stage-caption">${rich(sub)}</div>${part?formula(part.expr):''}`;
  fillWalkLab(q);root.classList.toggle('completed',done);
  $('walkIndex').textContent=fraction;
  $$('#walkTimeline button').forEach((b,j)=>{b.classList.toggle('filled',j<=i);b.setAttribute('aria-current',j===i?'step':'false')});
  root.querySelector('.walk-prev').disabled=i===0;root.querySelector('.walk-next').disabled=done;
  syncWalkButtons();
}
function setupWalkPanel(){
  const root=$('walkDock');root.innerHTML='';document.body.classList.toggle('story-mode',walkOpen());
  if(!walkOpen())return;
  $('coord').textContent='';setCursor('grab');
  const q=currentQuestion();
  const items=(S.mod==='kit'?'':tool('walkExit',q.data?'rotate-ccw':'arrow-left',q.data?L('题设','Givens'):L('探索','Back')))+rule+
    tool('zoom:1','plus',L('放大','Zoom in'))+tool('zoom:-1','minus',L('缩小','Zoom out'))+homeTool()+
    tool('walkAll','list-ordered',L('全部步骤','All steps'));
  setToolbar(toolbar(items));fillWalkDock(q)
}
let walkBounds=null;
function drawStory(){
  const q=currentQuestion(),pos=S.walkPos,small=W<560||H<460;
  const top=Math.min(90,$('tools').offsetTop+$('tools').offsetHeight+9),bt=$('walkDock').offsetTop-8;
  const range=Math.max(45,bt-top),pad=Math.min(small?24:37,range*.13);
  walkBounds=[top+pad,top+range-pad];
  G=null;handles=[];occupied=[[0,0,W,top-3],[0,bt+3,W,H]];
  const t=pos&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches?clamp((performance.now()-walkBirth)/760,0,1):1;
  storyFigure(q,pos,1-(1-t)**2);
  if(t<1)requestDraw()
}
function showSelf(q=currentQuestion()){
  let old=progress[q.id]?.draft||'';
  showDialog(L('写下解题思路','Work through the problem'),`<div class="stack"><span class="small">${qaMeta(q)}</span><div class="prompt">${rich(q.prompt)}</div><textarea id="examDraft" rows="4" maxlength="6000" placeholder="${L('写下关键式、推理或结论，可直接输入 LaTeX','Sketch your steps or conclusion. LaTeX is welcome.')}">${esc(old)}</textarea><div id="draftPreview"></div><div class="small">${L('草稿只存本机。证明与开放题请逐步对照自评。','Drafts stay on this device. Check each step of your written solution.')}</div><details class="self-details"><summary>${L('展开参考答案和推导','Check the worked solution')}</summary>${solutionBox(q)}${summarySteps(q)}<div class="taskbuttons">${button('self:0','bookmark',L('还需复习','Review'),'outline')+button('self:1','check',L('已掌握','Understood'),'primary')}</div></details></div><div class="dialog-foot">${button('close','','回到图像','outline')+button('walk:1','play',L('分步看推导','Walkthrough'),'primary')}</div>`,false,()=>showSelf(q));
  const inp=$('examDraft');
  function preview(){
    const v=inp.value;
    $('draftPreview').innerHTML=v.split('\n').filter(t=>t.trim()).map(t=>t.includes('$')||han.test(t)?'<div>'+rich(t)+'</div>':formula(t)).join('')
  }
  inp.oninput=()=>{const rec=progress[q.id]??={};rec.draft=inp.value;progressSave();preview()};preview()
}
actions.self=k=>{
  let rec=progress[S.exam]??={};rec.self=+k===1;rec.flag=!rec.self;progressSave();syncFlag();
  modal.close();toast(rec.self?L('已记录为自评掌握','Marked as understood'):L('已加入待复习','Added to review'))
};
function showWalkSteps(q){
  const previous=q.data?'':'<details class="self-details"><summary>'+L('原实验的文字推导','Notes from the original experiment')+'</summary><div class="steps derivation">'+q.steps.map(s=>'<p><span>'+rich(s)+'</span></p>').join('')+'</div>'+button('figure','scan-eye',L('查看原答案图','Original answer graph'),'outline full')+'</details>';
  showDialog('从图像到推导',`<div class="stack"><span class="small">${qaMeta(q)}</span><h2>${esc(q.title)}</h2><div class="prompt">${rich(q.prompt)}</div>${guideLinks(q)}${questionOptions(q,false)}${solutionBox(q)}
    <div class="small">${L('点任一步，图形会跳到对应位置。','Choose a step to see its construction.')}</div>${summarySteps(q)}
    ${previous}${q.trap?'<div class="result warning"><b>'+L('容易失分的地方','Watch out')+'</b><p>'+rich(q.trap)+'</p></div>':''}
    <div class="story-sources">${sourceLinks(q)}</div></div>
    <div class="dialog-foot">${button('close','','回到图像','outline')+button('walk:1','play',L('分步演示','Walkthrough'),'primary')+button('answer','pencil-line','作答','light')}</div>`,true)
}
